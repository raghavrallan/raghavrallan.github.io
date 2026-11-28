import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, { error: "Enter your name." }).max(80),
  email: z.email({ error: "Enter a valid email." }),
  topic: z.string().trim().min(2, { error: "Add a project topic." }).max(120),
  message: z.string().trim().min(10, { error: "Describe the architecture scope." }).max(4000),
});
