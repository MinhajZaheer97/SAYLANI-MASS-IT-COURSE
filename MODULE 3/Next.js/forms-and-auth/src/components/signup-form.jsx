// src/components/signup-form.jsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/lib/schemas";
import { useState } from "react";
import { signup } from "@/actions/auth";


export function SignupForm() {
// const {
// register,
// handleSubmit,
// formState: { errors, isSubmitting },
// } = useForm({
// resolver: zodResolver(signupSchema),
// mode: "onTouched", // validate a field after the user leaves it
// defaultValues: { name: "", email: "", password: "", confirmPassword: ""
// },
// });
// inside the component
const [formMessage, setFormMessage] = useState(null);
const { register, handleSubmit, setError, formState: { errors, isSubmitting }
} =
useForm({ resolver: zodResolver(signupSchema), mode: "onTouched" });

async function onSubmit(data) {
// Only runs when every field is valid
console.log("Valid data:", data);
setFormMessage(null);
const result = await signup(data);
if (!result.success) {
// Map each server field error into React Hook Form
for (const [field, messages] of Object.entries(result.fieldErrors ?? {}))
{
setError(field, { type: "server", message: messages[0] });
}
setFormMessage(result.message ?? "Something went wrong.");
return;
}
setFormMessage(result.message ?? null);

}
return (
<form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4
max-w-sm">
<div>
<label htmlFor="name">Name</label>
<input id="name" {...register("name")} className="border p-2 w-full"
/>
{errors.name && <p className="text-red-600 text-sm">
{errors.name.message}</p>}
</div>
<div>
<label htmlFor="email">Email</label>
<input id="email" type="email" {...register("email")}
className="border p-2 w-full" />
{errors.email && <p className="text-red-600 text-sm">
{errors.email.message}</p>}
</div>
<div>
<label htmlFor="password">Password</label>
<input id="password" type="password" {...register("password")}
className="border p-2 w-full" />
{errors.password && <p className="text-red-600 text-sm">
{errors.password.message}</p>}
</div>
<div>
<label htmlFor="confirmPassword">Confirm password</label>
<input id="confirmPassword" type="password"
{...register("confirmPassword")} className="border p-2 w-full" />
{errors.confirmPassword && (
<p className="text-red-600 text-sm">
{errors.confirmPassword.message}</p>
)}
</div>
{formMessage && <p role="status" className="text-sm">{formMessage}</p>}
<button type="submit" disabled={isSubmitting} className="bg-black textwhite px-4 py-2 rounded">
{isSubmitting ? "Creating account..." : "Sign up"}
</button>
</form>
);
}
