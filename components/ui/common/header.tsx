"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Compass, Shield, Menu, X } from "lucide-react";
import { SignInButton, SignUpButton, UserButton, SignedIn, SignedOut, useAuth, useUser } from "@clerk/nextjs";
import OrganizationSwitcher from "@/components/organization/organization-switcher";
import ThemeToggle from "@/components/theme-toggle";
import { useState } from "react";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { userId } = useAuth();
    const { user } = useUser();
    const isAdmin = user?.publicMetadata?.isAdmin === true;

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="wrapper">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="font-bold text-xl sm:text-2xl">Projekts.</div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                            <Home className="h-4 w-4" />
                            Home
                        </Link>
                        <Link href="/explore" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                            <Compass className="h-4 w-4" />
                            Explore
                        </Link>
                        {isAdmin && (
                            <Link href="/admin" className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                Admin
                            </Link>
                        )}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-2">
                        <ThemeToggle />
                        <SignedOut>
                            <SignInButton mode="modal">
                                <Button variant="ghost" size="sm">
                                    Sign In
                                </Button>
                            </SignInButton>
                            <SignUpButton mode="modal">
                                <Button variant="default" size="sm">
                                    Sign Up
                                </Button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <OrganizationSwitcher />
                            <UserButton />
                        </SignedIn>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden items-center gap-2">
                        <ThemeToggle />
                        <SignedIn>
                            <UserButton />
                        </SignedIn>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t animate-in slide-in-from-top-2">
                        <nav className="flex flex-col space-y-3">
                            <Link 
                                href="/" 
                                className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2 py-2"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <Home className="h-4 w-4" />
                                Home
                            </Link>
                            <Link 
                                href="/explore" 
                                className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2 py-2"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <Compass className="h-4 w-4" />
                                Explore
                            </Link>
                            {isAdmin && (
                                <Link 
                                    href="/admin" 
                                    className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2 py-2"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Shield className="h-4 w-4" />
                                    Admin
                                </Link>
                            )}
                            <SignedOut>
                                <SignInButton mode="modal">
                                    <Button variant="ghost" className="justify-start w-full" onClick={() => setMobileMenuOpen(false)}>
                                        Sign In
                                    </Button>
                                </SignInButton>
                                <SignUpButton mode="modal">
                                    <Button variant="default" className="justify-start w-full" onClick={() => setMobileMenuOpen(false)}>
                                        Sign Up
                                    </Button>
                                </SignUpButton>
                            </SignedOut>
                            <SignedIn>
                                <div className="pt-2">
                                    <OrganizationSwitcher />
                                </div>
                            </SignedIn>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}