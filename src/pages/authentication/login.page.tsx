import LoginForm from "@/components/forms/login.form";
import SignUpForm from "@/components/forms/signup.form";
import { FieldDescription } from "@/components/ui/field";
import { ShoppingBag } from "lucide-react"
import { useState } from "react";

const LoginPage = () => {
	const [isSignIn, setIsSignIn] = useState<boolean>(true)

	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<a href="#" className="flex items-center gap-2 self-center font-medium">
					<div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
						<ShoppingBag className="size-4" />
					</div>
					Qlipp Express
				</a>
				<div className="flex flex-col gap-6">
					{
						isSignIn ? <LoginForm setIsSignIn={setIsSignIn} /> : <SignUpForm setIsSignIn={setIsSignIn} />
					}

					<FieldDescription className="px-6 text-center">
						By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
						and <a href="#">Privacy Policy</a>.
					</FieldDescription>
				</div>
			</div>
		</div>
	)
}

export default LoginPage;