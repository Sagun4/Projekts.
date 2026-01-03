import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Compass, Shield } from "lucide-react";
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { isAdmin } from "@/lib/auth/admin";
import OrganizationSwitcher from "@/components/organization/organization-switcher";
import ThemeToggle from "@/components/theme-toggle";

export default async function Header() {
    const admin = await isAdmin();

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="wrapper">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="font-bold text-2xl">Projekts.</div>
                    </Link>

                    {/* Navigation */}
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                            <Home className="h-4 w-4" />
                            Home
                        </Link>
                        <Link href="/explore" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                            <Compass className="h-4 w-4" />
                            Explore
                        </Link>
                        {admin && (
                            <Link href="/admin" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                Admin
                            </Link>
                        )}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                        <ThemeToggle />
                        <SignedOut>
                            <SignInButton mode="modal">
                                <Button variant="ghost">
                                    Sign In
                                </Button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <Button variant="default">
                                    Sign Up
                                </Button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <OrganizationSwitcher />
                            <UserButton />
                        </SignedIn>
                    </div>
                </div>
            </div>
        </header>
    );
}