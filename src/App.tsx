import { Toaster } from "@/components/ui/sonner"
import DashboardPage from "./pages/dashboard/dashboard.page"
import { useEffect } from "react"
import LoginPage from "./pages/authentication/login.page"

function App() {

	useEffect(() => {
		fetch('http://localhost:3001/api/hello')
			.then(res => res.json())
			.then(data => console.log(data))
	})


	return (
		<>
			<Toaster />
			{/* <LoginPage /> */}
			<DashboardPage />
		</>
	)
}

export default App
