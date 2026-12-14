import type { ComponentType } from "react";

/**
 * Shared TypeScript types for the Projekts. application
 */

// ============= Product Types =============

export type ProductStatus = "pending" | "approved" | "rejected";
export type VoteType = "up" | "down";

export interface Product {
  id: number;
  name: string;
  slug: string;
  tagline?: string | null;
  description?: string | null;
  websiteUrl?: string | null;
  tags?: string[] | null;
  voteCount: number;
  status?: ProductStatus | string | null; // DB returns string, but we expect ProductStatus
  submittedBy?: string | null;
  userId?: string | null;
  organizationId?: string | null;
  createdAt?: Date | null;
  approvedAt?: Date | null;
}

export interface ProductWithVote extends Product {
  userVote?: VoteType | string | null; // DB returns string, but we expect VoteType
}

export interface SiteStats {
  totalWebsites: number;
  totalVotes: number;
  totalCategories: number;
  topTags: { tag: string; count: number }[];
}

// ============= Action Response Types =============

export interface ActionResponse<T = void> {
  success: boolean;
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string[]>;
  data?: T;
}

export interface SubmitProductResponse extends ActionResponse {
  slug?: string;
}

export interface VoteResponse extends ActionResponse {
  newVoteCount?: number;
  userVote?: VoteType | null;
}

// ============= Organization Types =============

export interface OrganizationContext {
  organizationId: string | null;
  role: string | null;
  isOrgMember: boolean;
  isOrgAdmin: boolean;
}

// ============= Component Props =============

export interface ProductCardProps {
  product: ProductWithVote;
  variant?: "grid" | "list";
  rank?: number;
}

export interface VoteButtonProps {
  productId: number;
  initialVoteCount: number;
  initialUserVote?: VoteType | string | null;
  variant?: "pill" | "vertical" | "compact";
  stopPropagation?: boolean;
}

export interface SectionHeaderProps {
  title: string;
  icon: ComponentType<{ className?: string }>;
  description: string;
  eyebrow?: string;
}
