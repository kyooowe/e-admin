import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useApi } from "@/hooks/use-api"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

const formSchema = z.object({
	email: z.string().email(),
	password: z.string()
		.min(4, "Password must be at least 4 characters long")
		.max(20, "Password must be at most 20 characters long")
})

type Props = {
	setIsSignIn: React.Dispatch<React.SetStateAction<boolean>>;
};

const LoginForm = ({ setIsSignIn }: Props) => {

	const { post } = useApi;

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	})

	const onSubmit = async (data: z.infer<typeof formSchema>) => {
		const obj = {
			email: data.email,
			password: data.password
		}

		const response = await post("user/auth", obj)
		console.log(response)
	}

	return (
		<Card>
			<CardHeader className="text-center">
				<CardTitle className="text-xl">Welcome back</CardTitle>
				<CardDescription>
					Login with your Github or Google account
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup>
						<Field>
							<Button variant="outline" type="button">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
									<path
										d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 0 0 7.863 10.92c.575.104.785-.25.785-.556 0-.274-.01-1-.016-1.962-3.2.696-3.878-1.543-3.878-1.543-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.699.079-.699 1.154.081 1.761 1.185 1.761 1.185 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.731-1.538-2.554-.29-5.238-1.277-5.238-5.684 0-1.255.448-2.282 1.183-3.087-.119-.29-.513-1.458.112-3.04 0 0 .965-.309 3.162 1.18a10.93 10.93 0 0 1 5.756 0c2.195-1.489 3.158-1.18 3.158-1.18.627 1.582.233 2.75.115 3.04.737.805 1.181 1.832 1.181 3.087 0 4.418-2.688 5.39-5.25 5.674.414.356.783 1.058.783 2.133 0 1.54-.014 2.782-.014 3.16 0 .309.207.665.792.552A11.502 11.502 0 0 0 23.5 12C23.5 5.648 18.352.5 12 .5z"
										fill="currentColor"
									/>
								</svg>
								Login with Github
							</Button>
							<Button variant="outline" type="button" className="mt-1">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
									<path
										d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
										fill="currentColor"
									/>
								</svg>
								Login with Google
							</Button>
						</Field>
						<FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
							Or continue with
						</FieldSeparator>
						<Controller
							name="email"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel htmlFor="email">Email</FieldLabel>
									<Input
										{...field}
										id="email"
										type="email"
										aria-invalid={fieldState.invalid}
										placeholder="m@example.com"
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
							name="password"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<div className="flex items-center">
										<FieldLabel htmlFor="password">Password</FieldLabel>
										<a
											href="#"
											className="ml-auto text-sm underline-offset-4 hover:underline"
										>
											Forgot your password?
										</a>
									</div>
									<Input
										{...field}
										id="password"
										type="password"
										aria-invalid={fieldState.invalid}
									/>
									{fieldState.invalid && (
										<FieldError errors={[fieldState.error]} />
									)}
								</Field>
							)}
						></Controller>

						<Field>
							<Button type="submit">Login</Button>
							<FieldDescription className="text-center">
								Don&apos;t have an account? <Button variant="link" onClick={() => setIsSignIn(false)}>Sign up</Button>
							</FieldDescription>
						</Field>
					</FieldGroup>
				</form>
			</CardContent>
		</Card>
	)
}

export default LoginForm;
