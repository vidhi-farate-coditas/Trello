import { PassThrough } from "node:stream";
import z, { email, string } from "zod";

export const ZUser = z.object({
  id:string().optional(),
name:z.string().min(1),
email:z.email(),
password:z.string().min(5),
role_id:z.string().min(1),
tenant_id :z.string().min(1),
 pwd_version:z.number().optional()
})

export type User=z.infer<typeof ZUser>