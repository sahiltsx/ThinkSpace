import { auth, clerkClient } from "@clerk/nextjs/server";
import  type { Prisma } from "./generated/prisma/client";



export function ScopeWhere(
    orgId:string | null |undefined,
    userId:string
):Prisma.WorkspaceWhereInput{
    return orgId ? {clerkorgId:orgId} : {clerkorgId:null , creatorId:userId};
}

export  async function getWorkspaceScope(userId:string) {
    const {orgId}=await auth();

    const orgName=orgId ? (
        await(
            await clerkClient()
        ).organizations.getOrganization({organizationId:orgId})
    ).name:"Personal";

    return {orgName,where:ScopeWhere(orgId,userId)}
}

