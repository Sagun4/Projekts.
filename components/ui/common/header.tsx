"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Home,
  Compass,
  Shield,
  Menu,
  X,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  SignedIn,
  SignedOut,
  useUser,
} from "@clerk/nextjs";
import OrganizationSwitcher from "@/components/organization/organization-switcher";
import ThemeToggle from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.isAdmin === true;

  const navLinks = [
    { href: "/", label: "Discover", icon: Home },
    { href: "/explore", label: "Explore", icon: Compass },
    ...(isAdmin ? [{ href: "/admin", label: "Admin", icon: Shield }] : []),
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="wrapper">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25 transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="size-4.5 stroke-[2.5]" />
            </span>
            <span className="font-display font-extrabold text-xl tracking-tight text-foreground">
              Projekts<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-border/70 bg-surface-elevated/70 p-1"
          >
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all",
                    active
                      ? "bg-card text-foreground shadow-xs border border-border/60"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className={cn("size-3.5", active && "text-primary")} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <Button
              asChild
              size="sm"
              variant="outline"
              className="rounded-full border-border bg-card hover:border-primary/40 hover:text-primary"
            >
              <Link href="/share" className="gap-1.5">
                <Plus className="size-3.5" />
                Submit Site
              </Link>
            </Button>

            <ThemeToggle />

            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm" className="rounded-full">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button variant="default" size="sm" className="rounded-full">
                  Sign Up
                </Button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <OrganizationSwitcher />
              <UserButton />
            </SignedIn>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <SignedIn>
              <UserButton />
            </SignedIn>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="rounded-full"
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/80 animate-in slide-in-from-top-2">
            <nav className="flex flex-col gap-1.5">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                    {label}
                  </Link>
                );
              })}

              <Link
                href="/share"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-primary-foreground mt-1"
              >
                <Plus className="size-4" />
                Submit a Website
              </Link>

              <SignedOut>
                <div className="grid grid-cols-2 gap-2 pt-3 mt-2 border-t border-border/60">
                  <SignInButton mode="modal">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button
                      variant="default"
                      className="w-full rounded-xl"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Button>
                  </SignUpButton>
                </div>
              </SignedOut>

              <SignedIn>
                <div className="pt-2 mt-1 border-t border-border/60">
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
