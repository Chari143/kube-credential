import prisma from '../config/database';

const verifyCredential = async (verificationData: any, workerId: string) => {
  try{
    const { holderEmail,credentialType } = verificationData;
    console.log(holderEmail);
    console.log(credentialType)
    // Find credential
    const credential = await prisma.credential.findFirst({
      where: {
        holderEmail: holderEmail,
        credentialType
      },
      select:{
        credentialId:true,
        holderEmail:true,
        credentialType:true,
        expiresAt:true,
        status:true,
        issuedAt:true,
        workerId:true
      }
    });
    console.log(credential)
  
    if (!credential) {
      return {
        isValid: false,
        reason: 'Credential not found',
      };
    }
    // Check if expired
    const now = new Date();
    const isExpired = credential.expiresAt && credential.expiresAt < now;
    const isActive = credential.status === 'ACTIVE';
    const isValid = !isExpired && isActive;
    
    const reason = isExpired ? 'Credential expired' : 
                  !isActive ? 'Credential not active' : 
                  'Valid credential';
  
    return {
      isValid,
      credential: isValid ? credential : null,
      reason,
      verifiedAt: new Date(),
      workerId,
    };
  } catch (error) {
    console.error('Error verifying credential:', error);
    throw error;
  }

};

export default { verifyCredential };