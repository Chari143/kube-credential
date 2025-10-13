import prisma from '../config/database';
export type CredentialType = | "BachelorDegree" | "MasterDegree" | "PhD" | "Diploma"|"SecondaryDegree"

export interface CredentialData {
  holderName: string;
  holderEmail: string;
  issuerName: string;
  credentialType: CredentialType;
  expiresAt?: Date;
}

const issueCredential = async (credentialData: CredentialData, workerId: string) => {
  const existingCredential = await prisma.credential.findFirst({
    where: {
      holderEmail: credentialData.holderEmail,
      credentialType:credentialData.credentialType
    },
  });

  if (existingCredential) {
    return {
      success: false,
      isAlreadyExist:true,
      message: 'Credential already issued for this holder'
    };
  }

  const createData: any = {
    holderName: credentialData.holderName,
    holderEmail: credentialData.holderEmail,
    issuerName: credentialData.issuerName,
    credentialType: credentialData.credentialType,
    workerId,
  };

  if (credentialData.expiresAt) {
    createData.expiresAt = new Date(credentialData.expiresAt);
  } else {
    const oneYearFromNow = new Date();
    oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1);
    createData.expiresAt = oneYearFromNow;
  }

  const newCredential = await prisma.credential.create({
    data: createData,
  });

  return {
    success:true,
    isAlreadyExist:false,
    message: `credential issued by ${workerId}`,
    data:{
      holderEmail:newCredential.holderEmail,
      credentialType:newCredential.credentialType
    }
  };
};

export default { issueCredential };
