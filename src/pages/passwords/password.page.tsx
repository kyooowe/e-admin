import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircleHeart, Plus, Landmark, Database, BriefcaseBusiness, Gamepad2, Info, Copy, ChevronDown, Pen, Trash, BookMarked } from "lucide-react"
import { ButtonGroup } from "@/components/ui/button-group"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const data = [
	{
		id: 1,
		websiteName: "Facebook",
		websiteUrl: "https://www.facebook.com",
		email: "user1@facebookmail.com",
		password: "Passw0rd!23",
		type: "socialMedia",
		createdBy: "Poto"
	},
	{
		id: 2,
		websiteName: "Instagram",
		websiteUrl: "https://www.instagram.com",
		email: "user2@instamail.com",
		password: "Insta@4567",
		type: "socialMedia",
		createdBy: "Tonet"
	},
	{
		id: 3,
		websiteName: "Twitter",
		websiteUrl: "https://www.twitter.com",
		email: "user3@twittermail.com",
		password: "Twit#8901",
		type: "socialMedia",
		createdBy: "Poto"
	},
	{
		id: 4,
		websiteName: "GitHub",
		websiteUrl: "https://www.github.com",
		email: "dev4@githubmail.com",
		password: "GitDev@2024",
		type: "socialMedia",
		createdBy: "Tonet"
	},
	{
		id: 5,
		websiteName: "Gmail",
		websiteUrl: "https://mail.google.com",
		email: "user5@gmail.com",
		password: "Gm@ilPass55",
		type: "socialMedia",
		createdBy: "Poto"
	},
	{
		id: 6,
		websiteName: "LinkedIn",
		websiteUrl: "https://www.linkedin.com",
		email: "pro6@linkedinmail.com",
		password: "LinkIn@7788",
		type: "socialMedia",
		createdBy: "Tonet"
	},

	// GAMES
	{
		id: 7,
		websiteName: "Steam",
		websiteUrl: "https://store.steampowered.com",
		email: "gamer7@steammail.com",
		password: "St3am@2024",
		type: "games",
		createdBy: "Poto"
	},
	{
		id: 8,
		websiteName: "Epic Games",
		websiteUrl: "https://store.epicgames.com",
		email: "player8@epicmail.com",
		password: "Epic#Game88",
		type: "games",
		createdBy: "Poto"
	},
	{
		id: 11,
		websiteName: "PlayStation Network",
		websiteUrl: "https://www.playstation.com",
		email: "psnuser11@psmail.com",
		password: "PSN@2024Secure",
		type: "games",
		createdBy: "Poto"
	},
	{
		id: 12,
		websiteName: "Xbox Live",
		websiteUrl: "https://www.xbox.com",
		email: "xboxuser12@xboxmail.com",
		password: "Xb0xLive#12",
		type: "games",
		createdBy: "Poto"
	},
	{
		id: 13,
		websiteName: "Battle.net",
		websiteUrl: "https://battle.net",
		email: "blizzard13@bnetmail.com",
		password: "Bnet@Secure13",
		type: "games",
		createdBy: "Poto"
	},

	// SOCIAL MEDIA CONT.
	{
		id: 9,
		websiteName: "Reddit",
		websiteUrl: "https://www.reddit.com",
		email: "user9@redditmail.com",
		password: "Red!tPass88",
		type: "socialMedia",
		createdBy: "Tonet"
	},
	{
		id: 10,
		websiteName: "Amazon",
		websiteUrl: "https://www.amazon.com",
		email: "shop10@amazonmail.com",
		password: "Am@zon2024!",
		type: "socialMedia",
		createdBy: "Poto"
	}
];

const PasswordPage = () => {

	const handleType = (typeName: string) => {
		if (typeName === "socialMedia") return "Social Media"
		if (typeName === "games") return "Games"
		if (typeName === "banks") return "Banks"
		if (typeName === "work") return "Work"
	}

	const handleTypeIcon = (typeName: string) => {
		if (typeName === "socialMedia") return <MessageCircleHeart />
		if (typeName === "games") return <Gamepad2 />
		if (typeName === "banks") return <Landmark />
		if (typeName === "work") return <BriefcaseBusiness />
	}

	return (
		<div className="px-3 lg:px-8">
			<Tabs defaultValue="all" className="w-full flex-col justify-start mt-4">
				<div className="flex items-center justify-between">
					<Select defaultValue="all">
						<SelectTrigger
							className="flex w-fit lg:hidden"
							size="sm"
							id="view-selector"
						>
							<SelectValue placeholder="Select a view" />
						</SelectTrigger>
						<SelectContent position="popper" className="w-auto">
							<SelectGroup>
								<SelectLabel>Passwords</SelectLabel>
								<SelectItem value="all">All</SelectItem>
								<SelectItem value="social">Social Media</SelectItem>
								<SelectItem value="banks">Banks</SelectItem>
								<SelectItem value="games">Games</SelectItem>
								<SelectItem value="work">Work</SelectItem>
								<SelectItem value="general">General</SelectItem>
							</SelectGroup>
						</SelectContent>
					</Select>
					<TabsList className="hidden lg:flex **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:bg-muted-foreground/30 **:data-[slot=badge]:px-1">
						<TabsTrigger value="all">
							<Database />
							All <Badge variant="secondary">3</Badge>
						</TabsTrigger>
						<TabsTrigger value="social">
							<MessageCircleHeart />
							Social Media <Badge variant="secondary">3</Badge>
						</TabsTrigger>
						<TabsTrigger value="banks">
							<Landmark />
							Banks <Badge variant="secondary">2</Badge>
						</TabsTrigger>
						<TabsTrigger value="work">
							<BriefcaseBusiness />
							Work <Badge variant="secondary">10</Badge>
						</TabsTrigger>
						<TabsTrigger value="games">
							<Gamepad2 />
							Games <Badge variant="secondary">10</Badge>
						</TabsTrigger>
						<TabsTrigger value="general">
							<BookMarked />
							General <Badge variant="secondary">2</Badge>
						</TabsTrigger>
					</TabsList>
					<div className="flex items-center gap-2">
						<Drawer>
							<DrawerTrigger asChild>
								<Button variant="outline" size="sm">
									<Plus />
									Add Password
								</Button>
							</DrawerTrigger>
							<DrawerContent>
								<DrawerHeader>
									<DrawerTitle>Add Password</DrawerTitle>
									<DrawerDescription>
										Tonet please fill all the details.
									</DrawerDescription>
								</DrawerHeader>

								<div className="mx-auto w-full max-w-lg px-4">
									<FieldSet>
										<FieldGroup>
											<div>
												<Field>
													<FieldLabel htmlFor="websiteName">Website Name</FieldLabel>
													<Input id="websiteName" type="text" placeholder="Facebook" />
												</Field>

												<Field className="mt-4 mb-2">
													<FieldLabel htmlFor="websiteUrl">URL</FieldLabel>
													<InputGroup>
														<InputGroupInput id="websiteUrl" placeholder="facebook.com" />
														<InputGroupAddon>
															<InputGroupText>https://</InputGroupText>
														</InputGroupAddon>
													</InputGroup>
												</Field>
											</div>
											<Separator />
											<div className="grid grid-cols-2 gap-4">
												<Field>
													<FieldLabel htmlFor="email">Email / Username</FieldLabel>
													<Input id="email" type="text" placeholder="kyooowebrinas@gmail.com" />
												</Field>

												<Field>
													<FieldLabel htmlFor="password">Password</FieldLabel>
													<Input id="password" type="text" placeholder="•••••••••••••" />
												</Field>
											</div>
											<div className="grid grid-cols-2 gap-4 mb-2">
												<Field>
													<FieldLabel htmlFor="passwordType">
														Password Type
													</FieldLabel>
													<Select defaultValue="socialMedia">
														<SelectTrigger id="passwordType">
															<SelectValue placeholder="Select Type" />
														</SelectTrigger>
														<SelectContent>
															<SelectGroup>
																<SelectItem value="socialMedia">Social Media</SelectItem>
																<SelectItem value="banks">Banks</SelectItem>
																<SelectItem value="work">Work</SelectItem>
																<SelectItem value="games">Games</SelectItem>
																<SelectItem value="general">General</SelectItem>
															</SelectGroup>
														</SelectContent>
													</Select>
												</Field>
												<Field>
													<FieldLabel htmlFor="user">
														User
													</FieldLabel>
													<Select defaultValue="poto">
														<SelectTrigger id="user">
															<SelectValue placeholder="Select User" />
														</SelectTrigger>
														<SelectContent>
															<SelectGroup>
																<SelectItem value="poto">Poto Pogi</SelectItem>
																<SelectItem value="kyooowe">Kyooowe Super Pogi</SelectItem>
																<SelectItem value="tonet">Tonet</SelectItem>
															</SelectGroup>
														</SelectContent>
													</Select>
												</Field>
											</div>
										</FieldGroup>
									</FieldSet>
								</div>

								<DrawerFooter className="mx-auto w-full max-w-lg">
									<Button>Submit</Button>
									<DrawerClose asChild>
										<Button variant="outline">Cancel</Button>
									</DrawerClose>
								</DrawerFooter>
							</DrawerContent>
						</Drawer>
					</div>
				</div>
			</Tabs>
			<div className="mt-4 mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{
					data.map((item, i) => (
						<Card size="default" className="w-full" key={i}>
							<CardHeader>
								<div className="flex items-start justify-between w-full gap-2">

									{/* Left */}
									<div className="flex flex-col min-w-0">
										<CardTitle className="truncate">
											{item.websiteName}
										</CardTitle>
										<CardDescription className="text-xs text-muted-foreground truncate">
											{item.websiteUrl}
										</CardDescription>
									</div>

									{/* Right Div (always right) */}
									<div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
										<Badge variant="destructive" className="whitespace-nowrap">
											{handleTypeIcon(item.type)}
											{handleType(item.type)}
										</Badge>
										<Badge className="default whitespace-nowrap">
											{item.createdBy}
										</Badge>
									</div>
								</div>
							</CardHeader>

							<CardContent>
								<InputGroup className="[--radius:9999px]">
									<Popover>
										<PopoverTrigger asChild>
											<InputGroupAddon>
												<InputGroupButton variant="secondary" size="icon-xs">
													<Info />
												</InputGroupButton>
											</InputGroupAddon>
										</PopoverTrigger>

										<PopoverContent align="start" className="flex flex-col gap-1 rounded-xl text-sm">
											<p className="font-medium">Username or Email</p>
										</PopoverContent>
									</Popover>

									<InputGroupInput id="email" value={item.email} readOnly />

									<InputGroupAddon align="inline-end">
										<InputGroupButton onClick={() => toast.success("Email copied to clipboard")}>
											<Copy />
										</InputGroupButton>
									</InputGroupAddon>
								</InputGroup>

								<InputGroup className="[--radius:9999px] mt-3 mb-1">
									<Popover>
										<PopoverTrigger asChild>
											<InputGroupAddon>
												<InputGroupButton variant="secondary" size="icon-xs">
													<Info />
												</InputGroupButton>
											</InputGroupAddon>
										</PopoverTrigger>

										<PopoverContent align="start" className="flex flex-col gap-1 rounded-xl text-sm">
											<p className="font-medium">Password</p>
										</PopoverContent>
									</Popover>

									<InputGroupInput id="password" value={item.password} readOnly />

									<InputGroupAddon align="inline-end">
										<InputGroupButton onClick={() => toast.success("Password copied to clipboard")}>
											<Copy />
										</InputGroupButton>
									</InputGroupAddon>
								</InputGroup>
							</CardContent>

							<CardFooter>
								<ButtonGroup className="w-full flex">

									<Button variant="outline" className="flex-1">
										Decrpyt Password
									</Button>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant="outline" className="pl-2!">
												<ChevronDown />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align="end" className="w-44">
											<DropdownMenuGroup>
												<DropdownMenuItem>
													<Pen />
													Update Password
												</DropdownMenuItem>
											</DropdownMenuGroup>
											<DropdownMenuSeparator />
											<DropdownMenuGroup>
												<DropdownMenuItem variant="destructive">
													<Trash />
													Delete Password
												</DropdownMenuItem>
											</DropdownMenuGroup>
										</DropdownMenuContent>
									</DropdownMenu>
								</ButtonGroup>
							</CardFooter>
						</Card>
					))
				}
			</div>
		</div>
	)
}

export default PasswordPage