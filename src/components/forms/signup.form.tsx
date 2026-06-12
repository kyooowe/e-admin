import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { useApi } from "@/hooks/use-api";
import type { IUserCreate } from "../../interface/user.interface";

const formSchema = z.object({
	username: z.string()
		.min(3, "Username must be at least 3 characters long")
		.max(20, "Username must be at most 20 characters long"),
	email: z.string().email(),
	password: z.string()
		.min(5, "Password must be at least 5 characters long")
		.max(20, "Password must be at most 20 characters long"),
	confirmPassword: z.string()
		.min(5, "Confirm Password must be at least 5 characters long")
		.max(20, "Confirm Password must be at most 20 characters long")
})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	});

type Props = {
	setIsSignIn: React.Dispatch<React.SetStateAction<boolean>>;
};

const SignUpForm = ({ setIsSignIn }: Props) => {

	const { post } = useApi;

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			username: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	})

	const onSubmit = async (data: z.infer<typeof formSchema>) => {
		const obj: IUserCreate = {
			id: 0,
			name: data.username,
			email: data.email,
			password: data.password,
		};

		const response = await post("user", obj);
		console.log(response)
	}

	return (
		<Card>
			<CardHeader className="text-center">
				<CardTitle className="text-xl">Create Account</CardTitle>
				<CardDescription>
					Enter your information below to create your account
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<Controller
						name="username"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="username">Username</FieldLabel>
								<Input
									{...field}
									id="username"
									type="text"
									placeholder="john_doe"
									aria-invalid={fieldState.invalid}
									autoComplete="off"
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					>
					</Controller>
					<Controller
						name="email"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field className="mt-4" data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email">Email</FieldLabel>
								<Input
									{...field}
									id="email"
									type="email"
									placeholder="m@example.com"
									aria-invalid={fieldState.invalid}
									autoComplete="off"
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					>
					</Controller>

					<div className="flex gap-2">
						<div className="flex-col">
							<Controller
								name="password"
								control={form.control}
								render={({ field, fieldState }) => (
									<Field className="mt-4" data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="password">Password</FieldLabel>
										<Input
											{...field}
											id="password"
											type="password"
											placeholder="••••••••"
											aria-invalid={fieldState.invalid}
											autoComplete="off"
										/>
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)}
							>
							</Controller>
						</div>
						<div className="flex-col">
							<Controller
								name="confirmPassword"
								control={form.control}
								render={({ field, fieldState }) => (
									<Field className="mt-4" data-invalid={fieldState.invalid}>
										<FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
										<Input
											{...field}
											id="confirmPassword"
											type="password"
											placeholder="••••••••"
											aria-invalid={fieldState.invalid}
											autoComplete="off"
										/>
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
								)}
							>
							</Controller>
						</div>
					</div>
					<Field className="mt-5">
						<Button type="submit">Login</Button>
						<FieldDescription className="text-center">
							Already have an account? <Button variant="link" onClick={() => setIsSignIn(true)}>Sign in</Button>
						</FieldDescription>
					</Field>
				</form>
			</CardContent>
		</Card>
	)
}

export default SignUpForm