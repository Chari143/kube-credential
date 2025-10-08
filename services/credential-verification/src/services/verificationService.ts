import prisma from '../config/database';
import { VerificationRequest, VerificationResponse } from '../types/verification';

export class VerificationService {
  private workerId: string;

  constructor() {
    this.workerId = process.env.WORKER_ID || `worker-${Math.floor(Math.random() * 1000)}`;
  }

  async verifyCredential(verificationData: VerificationRequest): Promise<VerificationResponse> {
    try {
      // Ensure a Worker record exists for this pod
      let worker = await prisma.worker.findFirst({ where: { worker: this.workerId } });
      if (!worker) {
        worker = await prisma.worker.create({ data: { worker: this.workerId } });
      }

      // Enforce permission: must be VERIFY or BOTH
      if (worker.permission === 'ISSUE') {
        return {
          success: true,
          message: 'Credential verification completed',
          isValid: false,
          verifiedBy: this.workerId,
          verifiedAt: new Date(),
          reason: 'Worker not permitted to verify credentials'
        };
      }

      // Find the credential with relations
      const credential = await prisma.credential.findUnique({
        where: { credentialId: verificationData.credentialId },
        include: { worker: true, status: true }
      });

      if (!credential) {
        // Log the verification attempt
        await this.logVerification(worker.id, verificationData.credentialId, false, 'Credential not found');
        
        return {
          success: true,
          message: 'Credential verification completed',
          isValid: false,
          verifiedBy: this.workerId,
          verifiedAt: new Date(),
          reason: 'Credential not found'
        };
      }

      // Check if credential is expired
      if (credential.expiresAt && credential.expiresAt < new Date()) {
        await this.logVerification(worker.id, verificationData.credentialId, false, 'Credential expired');
        
        return {
          success: true,
          message: 'Credential verification completed',
          isValid: false,
          credential: {
            id: credential.id,
            credentialId: credential.credentialId,
            holderName: credential.holderName,
            holderEmail: credential.holderEmail,
            issuedAt: credential.issuedAt,
            expiresAt: credential.expiresAt || undefined,
            status: credential.status.status,
            workerId: credential.worker.worker
          },
          verifiedBy: this.workerId,
          verifiedAt: new Date(),
          reason: 'Credential expired'
        };
      }

      // Additional validation if holderEmail is provided
      if (verificationData.holderEmail && credential.holderEmail !== verificationData.holderEmail) {
        await this.logVerification(worker.id, verificationData.credentialId, false, 'Holder email mismatch');
        
        return {
          success: true,
          message: 'Credential verification completed',
          isValid: false,
          verifiedBy: this.workerId,
          verifiedAt: new Date(),
          reason: 'Holder email mismatch'
        };
      }
      
      // Credential is valid
      await this.logVerification(worker.id, verificationData.credentialId, true);
      
      return {
        success: true,
        message: `credential verified by ${this.workerId}`,
        isValid: true,
        credential: {
          id: credential.id,
          credentialId: credential.credentialId,
          holderName: credential.holderName,
          holderEmail: credential.holderEmail,
          issuedAt: credential.issuedAt,
          expiresAt: credential.expiresAt || undefined,
          status: credential.status.status,
          workerId: credential.worker.worker
        },
        verifiedBy: this.workerId,
        verifiedAt: new Date()
      };

    } catch (error) {
      console.error('Error verifying credential:', error);
      return {
        success: false,
        message: 'Internal server error while verifying credential',
        isValid: false,
        verifiedBy: this.workerId,
        verifiedAt: new Date()
      };
    }
  }

  private async logVerification(workerId: string, credentialId: string, isValid: boolean, reason?: string) {
    try {
      const credential = await prisma.credential.findUnique({ where: { credentialId } });
      if (!credential) return;
      await prisma.verificationLog.create({
        data: {
          credentialId: credential.id,
          workerId,
          isValid,
          reason
        }
      });
    } catch (error) {
      console.error('Error logging verification:', error);
    }
  }

  async getVerificationLogs(credentialId?: string) {
    try {
      const logs = await prisma.verificationLog.findMany({
        where: credentialId ? { credential: { credentialId } } : {},
        include: { credential: true, verifiedBy: true },
        orderBy: { verifiedAt: 'desc' }
      });

      return logs;
    } catch (error) {
      console.error('Error fetching verification logs:', error);
      return [];
    }
  }
}