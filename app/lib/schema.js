import { z } from "zod";

export const accountSchema = z.object({
  name: z.string().nonempty("Account name is required"),
  type: z.enum(["CURRENT", "SAVINGS"]),
  balance: z
    .union([z.string(), z.number()])
    .transform((val) => (typeof val === "string" ? parseFloat(val) : val))
    .refine((val) => !isNaN(val) && val >= 0, {
      message: "Balance must be a non-negative number",
    }),
  isDefault: z.boolean(),
});
