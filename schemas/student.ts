import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.number().int().min(5).max(100),
  class: z.string().min(1, "Class is required"),
 });

export type StudentInput = z.infer<typeof studentSchema>;