import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client/extension";

const prisma = new PrismaClient();

export async function GET() {
  const users = await prisma.users.findMany();
  return NextResponse.json(users);
}
