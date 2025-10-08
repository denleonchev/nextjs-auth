"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { Roles } from "../../../types/global";
import { revalidatePath } from "next/cache";

export async function setRole(formData: FormData) {
    const { sessionClaims } = await auth();

    const currentUserRole = sessionClaims?.metadata.role;
    if (currentUserRole !== "admin") {
        throw new Error("Only admins can set roles");
    }
    
    const client = await clerkClient();
    const userId = formData.get("id") as string;
    const role = formData.get("role") as Roles;

    try {
        await client.users.updateUser(userId, {
            publicMetadata: { role }
        });

        revalidatePath("/admin");
    } catch (error) {
        console.log(error);
        throw new Error("Failed to update user role");
    }
}

export async function removeRoles(formData: FormData) {
    const { sessionClaims } = await auth();

    const currentUserRole = sessionClaims?.metadata.role;
    if (currentUserRole !== "admin") {
        throw new Error("Only admins can set roles");
    }
    
    const client = await clerkClient();
    const userId = formData.get("id") as string;

    try {
        await client.users.updateUser(userId, {
            publicMetadata: { role: null }
        });

        revalidatePath("/admin");
    } catch (error) {
        throw new Error("Failed to remove user roles");
    }
}