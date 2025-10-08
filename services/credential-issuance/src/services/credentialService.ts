import prisma from '../config/database';
import { CredentialRequest } from '../types/credential';

const issueCredential = async (data: CredentialRequest, workerId: string) => {
  const { holderName, holderEmail, issuerName, expiresAt } = data;

  // Check if a similar credential already exists
  const existingCredential = await prisma.credential.findFirst({
    where: {
      holderName,
      holderEmail,
      issuerName,
    },
  });

  if (existingCredential) {
    throw new Error('Credential already issued');
  }

  // Create the new credential
  const newCredential = await prisma.credential.create({
    data: {
      holderName,
      holderEmail,
      issuerName,
      expiresAt,
      issuedAt: new Date(),
      status: 'issued',
      workerId,
    },
  });

  return newCredential;
};

export default { issueCredential };
