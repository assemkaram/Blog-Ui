import { z } from "zod";

export const postSchema = z.object({
  title: z.string().min(3, "title Must Be More Than 3 Characters"),
  content: z.string().min(1, "Content Is Required"),
});
