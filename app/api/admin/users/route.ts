import { NextResponse } from "next/server";
import { getServerSession } from "next-auth"; 
import dbConnect from "@/app/lib/mongodb";
import User from "@/app/models/User";

import { authOptions } from "../../auth/[...nextauth]/route"; 

export async function GET() {
  const session = await getServerSession(authOptions);


  // @ts-ignore
  const userRole = session?.user?.role;

  // Check if admin
  if (!userRole || userRole.toLowerCase() !== "admin") {
    console.log(`Access Denied. User role is: ${userRole}`);
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }
  
  await dbConnect();
  const users = await User.find({}).select("-password").sort({ createdAt: -1 });
  
  return NextResponse.json(users);
}