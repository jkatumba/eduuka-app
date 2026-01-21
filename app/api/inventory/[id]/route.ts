import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import dbConnect from "@/app/lib/mongodb"; 
import Inventory from "@/app/models/Inventory"; 
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

type Props = {
  params: Promise<{ id: string }>;
};

// admin update inventory
export async function PATCH(req: Request, { params }: Props) {
  const { id } = await params;

  const session = await getServerSession(authOptions);
  // @ts-ignore
  const role = session?.user?.role;

  if (role !== "admin") {
    return NextResponse.json({ message: "Access Denied" }, { status: 403 });
  }

  try {
    const body = await req.json();
    await dbConnect();
    
    const updatedItem = await Inventory.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json(updatedItem);
  } catch (err) {
    return NextResponse.json({ message: "Update failed" }, { status: 500 });
  }
}

// admin delete inventory
export async function DELETE(req: Request, { params }: Props) {
  const { id } = await params;

  const session = await getServerSession(authOptions);
  // @ts-ignore
  const role = session?.user?.role;

  if (role !== "admin") {
    return NextResponse.json({ message: "Access Denied" }, { status: 403 });
  }

  try {
    await dbConnect();
    await Inventory.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    return NextResponse.json({ message: "Delete failed" }, { status: 500 });
  }
}