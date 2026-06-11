import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 })

  const { title, description, budget, categoryId } = await req.json()

  if (!title || !description || !budget || !categoryId) {
    return NextResponse.json({ error: "Faltan campos" }, { status: 400 })
  }

  const project = await prisma.project.create({
    data: {
      title,
      description,
      budget,
      categoryId,
      clientId: session.user.id,
    },
  })

  return NextResponse.json(project, { status: 201 })
}