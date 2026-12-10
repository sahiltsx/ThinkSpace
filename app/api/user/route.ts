"use server"

import prisma from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";


export async function CheckUser() {

    const clerkUser=await currentUser();

    if(!clerkUser) return null;

    const userExit=await prisma.user.findUnique({
        where:{clerkId:clerkUser.id}
    });

    if(userExit) return userExit;


    const email=clerkUser.emailAddresses[0]?.emailAddress;

    if(!email) return null;

    return prisma.user.create({
        data:{
            clerkId:clerkUser.id,
            email,
            name:`${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || null,
            imageUrl:clerkUser.imageUrl
        }
    })
    
}