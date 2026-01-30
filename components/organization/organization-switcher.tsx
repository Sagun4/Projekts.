"use client";

import { useOrganization, useOrganizationList } from "@clerk/nextjs";
import { Building2, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function OrganizationSwitcher() {
  const { organization } = useOrganization();
  const { userMemberships, setActive } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });

  // If no organizations, don't show anything
  if (!userMemberships?.data || userMemberships.data.length === 0) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          <span className="hidden sm:inline">
            {organization?.name || "Personal"}
          </span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Switch Organization</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Personal Account */}
        <DropdownMenuItem
          onClick={() => {
            setActive?.({ organization: null });
            toast.success("Switched to Personal Account");
          }}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
              👤
            </div>
            <span>Personal Account</span>
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Organizations */}
        {userMemberships.data.map((membership) => (
          <DropdownMenuItem
            key={membership.organization.id}
            onClick={() => {
              setActive?.({ organization: membership.organization.id });
              toast.success(`Switched to ${membership.organization.name}`);
            }}
            className="cursor-pointer"
          >
            <div className="flex items-center gap-2">
              {membership.organization.imageUrl ? (
                <Image
                  src={membership.organization.imageUrl}
                  alt={membership.organization.name}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded object-cover"
                />
              ) : (
                <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-4 w-4" />
                </div>
              )}
              <span>{membership.organization.name}</span>
            </div>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />
        
        {/* View Current Org */}
        {organization && (
          <DropdownMenuItem asChild>
            <Link href={`/organization/${organization.id}`}>
              View Organization Page
            </Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
