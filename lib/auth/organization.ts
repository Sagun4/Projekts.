import { auth } from "@clerk/nextjs/server";

export async function getCurrentOrganization() {
  try {
    const { orgId, orgRole } = await auth();
    
    return {
      organizationId: orgId || null,
      role: orgRole || null,
      isOrgMember: !!orgId,
      isOrgAdmin: orgRole === "org:admin",
    };
  } catch (error) {
    console.error("Error getting organization:", error);
    return {
      organizationId: null,
      role: null,
      isOrgMember: false,
      isOrgAdmin: false,
    };
  }
}
