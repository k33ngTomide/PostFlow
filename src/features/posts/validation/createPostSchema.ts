import * as Yup from "yup"
import type { CreatePostInput } from "@/features/posts/types/post"

export const createPostInitialValues: CreatePostInput = {
  title: "",
  body: "",
  userId: 1,
}

export const createPostSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required.")
    .min(3, "Title must be at least 3 characters.")
    .max(100, "Title must be 100 characters or fewer."),
  body: Yup.string()
    .trim()
    .required("Body is required.")
    .min(10, "Body must be at least 10 characters."),
  userId: Yup.number()
    .typeError("User ID must be a whole number.")
    .required("User ID is required.")
    .integer("User ID must be a whole number.")
    .min(1, "User ID must be between 1 and 10.")
    .max(10, "User ID must be between 1 and 10."),
})
