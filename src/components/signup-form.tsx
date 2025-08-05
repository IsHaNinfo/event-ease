import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

export function SignUpForm({
    className,
    initialType = "individual",
    ...props
}: React.ComponentProps<"div"> & { initialType?: "individual" | "organization" }) {
    const [type, setType] = useState<"individual" | "organization">(initialType)
    const router = useRouter() // Add this line

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">
                        {type === "organization" ? "Sign Up as Organization" : "Sign Up as Individual"}
                    </CardTitle>
                    <CardDescription>
                        Sign Up with your Apple or Google account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="grid gap-6">
                            <div className="flex flex-col gap-4">
                                <Button variant="outline" className="w-full">
                                    {/* ...Apple SVG... */}
                                    Login with Apple
                                </Button>
                                <Button variant="outline" className="w-full">
                                    {/* ...Google SVG... */}
                                    Login with Google
                                </Button>
                            </div>
                            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                <span className="bg-card text-muted-foreground relative z-10 px-2">
                                    Or continue with
                                </span>
                            </div>
                            <div className="grid gap-6">
                                {type === "organization" && (
                                    <>
                                        <div className="grid gap-3">
                                            <Label htmlFor="organization">Organization Name</Label>
                                            <Input id="organization" type="text" placeholder="Organization Name" required />
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="phone">Organization Phone</Label>
                                            <Input id="phone" type="tel" placeholder="Phone Number" required />
                                        </div>
                                        <div className="grid gap-3">
                                            <Label htmlFor="address">Organization Address</Label>
                                            <Input id="address" type="text" placeholder="Address" required />
                                        </div>
                                    </>
                                )}
                                <div className="grid gap-3">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <div className="flex items-center">
                                        <Label htmlFor="password">Password</Label>
                                        <a
                                            href="#"
                                            className="ml-auto text-sm underline-offset-4 hover:underline"
                                        >
                                            Forgot your password?
                                        </a>
                                    </div>
                                    <Input id="password" type="password" required />
                                </div>
                                <Button type="submit" className="w-full">
                                    Sign Up
                                </Button>
                            </div>
                            <div className="flex justify-center gap-4 text-center text-sm">
                                {type === "organization" ? (
                                    <>
                                        <button
                                            type="button"
                                            className="underline underline-offset-4"
                                            onClick={() => setType("individual")}
                                        >
                                            Sign up as Individual
                                        </button>
                                        <button
                                            type="button"
                                            className="underline underline-offset-4"
                                            onClick={() => router.push("/login")}
                                        >
                                            Login
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            className="underline underline-offset-4"
                                            onClick={() => setType("organization")}
                                        >
                                            Sign up as Organization
                                        </button>
                                        <button
                                            type="button"
                                            className="underline underline-offset-4"
                                            onClick={() => router.push("/login")}
                                        >
                                            Login
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
            <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
                and <a href="#">Privacy Policy</a>.
            </div>
        </div>
    )
}