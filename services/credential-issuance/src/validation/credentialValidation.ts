import { z } from "zod";

export const credentialValidationSchema = z.object({
  body: z.object({
    holderName: z.string().min(1, { message: "Holder name is required" }),
    holderEmail: z.string().email({ message: "Invalid email address" }),
    issuerName: z.string().min(1, { message: "Issuer name is required" }),
    credentialType: z.enum([
      "BachelorDegree",
      "MasterDegree", 
      "PhD",
      "Diploma",
      "SecondaryDegree"
    ]),
    expiresAt: z.string().datetime().optional().transform((str) => str ? new Date(str) : undefined),
  }),
});
