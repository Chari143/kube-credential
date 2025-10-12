import { z } from 'zod';

export const verificationValidationSchema = z.object({
  body: z.object({
    holderEmail: z.string().email().optional(),
    credentialType: z.enum([
      "BachelorDegree",
      "MasterDegree",
      "PhD",
      "Diploma",
      "SecondaryDegree"
    ]),
  }),
});
