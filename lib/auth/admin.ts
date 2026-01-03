import { auth, currentUser } from "@clerk/nextjs/server";

export async function isAdmin(): Promise<boolean> {
  try {
    const user = await currentUser();
    
    if (!user) {
      return false;
    }

    // Check if user has isAdmin set to true in public metadata
    const publicMetadata = user.publicMetadata as { isAdmin?: boolean };
    return publicMetadata?.isAdmin === true;
  } catch (error) {
    console.error("Error checking admin status:", error);
    return false;
  }
}

export async function requireAdmin() {
  const admin = await isAdmin();
  
  if (!admin) {
    throw new Error("Unauthorized: Admin access required");
  }
  
  return admin;
}
