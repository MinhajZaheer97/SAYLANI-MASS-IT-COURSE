// src/actions/auth.js
"use server";
import { z } from "zod";
import { signupSchema } from "@/lib/schemas";
export async function signup(input) {
// NEVER trust input. It may not come from your form at all.
const parsed = signupSchema.safeParse(input);
if (!parsed.success) {
return {
success: false,
message: "Please fix the errors below.",
fieldErrors: z.flattenError(parsed.error).fieldErrors,
};
}
const { name, email } = parsed.data; // clean, trimmed, lowercased
console.log("Server received a valid signup for", name, email);
return { success: true, message: "Account created!" };
}