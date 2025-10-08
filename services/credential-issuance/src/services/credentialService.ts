import { v4 as uuidv4 } from 'uuid';
import prisma from '../config/database';
import { CredentialRequest, CredentialResponse } from '../types/credential';

export class CredentialService {
  private workerId: string;

  constructor() {
    this.workerId = process.env.WORKER_ID || `worker-${Math.floor(Math.random() * 1000)}`;
  }

  async issueCredential(credentialData: CredentialRequest): Promise<CredentialResponse> {
    try {
      // Generate unique credential ID
      const credentialId = uuidv4();

      // Ensure a Worker record exists for this pod
      const worker = await prisma.worker.upsert({
        where: { worker: this.workerId },
        update: {},
        create: { worker: this.workerId }
      });

      // Enforce permission: must be ISSUE or BOTH
      if (worker.permission === 'VERIFY') {
        return {
          success: false,
          message: 'Worker not permitted to issue credentials',
          workerId: this.workerId
        };
      }

      // Ensure an 'active' Status record exists
      const activeStatus = await prisma.status.upsert({
        where: { status: 'active' },
        update: {},
        create: { status: 'active' }
      });

      // Check if credential already exists for this holder (active)
      const existingCredential = await prisma.credential.findFirst({
        where: {
          holderEmail: credentialData.holderEmail,
          statusId: activeStatus.id
        }
      });

      if (existingCredential) {
        return {
          success: false,
          message: `Credential of type '${credentialData.credentialType}' already issued for ${credentialData.holderEmail}`,
          workerId: this.workerId
        };
      }

      // Create new credential
      const newCredential = await prisma.credential.create({
        data: {
          credentialId,
          holderName: credentialData.holderName,
          holderEmail: credentialData.holderEmail,
          expiresAt: credentialData.expiresAt,
          workerId: worker.id,
          statusId: activeStatus.id
        },
        include: { worker: true, status: true }
      });

      return {
        success: true,
        message: `credential issued by ${this.workerId}`,
        credential: {
          id: newCredential.id,
          credentialId: newCredential.credentialId,
          holderName: newCredential.holderName,
          holderEmail: newCredential.holderEmail,
          issuedAt: newCredential.issuedAt,
          expiresAt: newCredential.expiresAt,
          status: newCredential.status.status,
          workerId: newCredential.worker.worker
        },
        workerId: this.workerId
      };

    } catch (error) {
      console.error('Error issuing credential:', error);
      return {
        success: false,
        message: 'Internal server error while issuing credential',
        workerId: this.workerId
      };
    }
  }

  async getCredentialById(credentialId: string) {
    try {
      const credential = await prisma.credential.findUnique({
        where: { credentialId }
      });

      return credential;
    } catch (error) {
      console.error('Error fetching credential:', error);
      return null;
    }
  }

  async getAllCredentials() {
    try {
      const credentials = await prisma.credential.findMany({
        orderBy: { issuedAt: 'desc' }
      });

      return credentials;
    } catch (error) {
      console.error('Error fetching credentials:', error);
      return [];
    }
  }
}