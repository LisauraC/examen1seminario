import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const role = (session.user as any).role

  const projects = role === "CLIENT"
    ? await prisma.project.findMany({
        where: { clientId: session.user.id },
        include: { category: true, _count: { select: { proposals: true } } },
        orderBy: { createdAt: "desc" },
      })
    : await prisma.project.findMany({
        where: { status: "OPEN" },
        include: { category: true, client: true, _count: { select: { proposals: true } } },
        orderBy: { createdAt: "desc" },
      })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          {role === "CLIENT" ? "Mis proyectos" : "Proyectos disponibles"}
        </h1>
        {role === "CLIENT" && (
          <Link
            href="/projects/new"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            + Publicar proyecto
          </Link>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          {role === "CLIENT"
            ? "Aún no has publicado proyectos."
            : "No hay proyectos disponibles por el momento."}
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <div key={project.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-gray-800 text-lg">{project.title}</h2>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">{project.description}</p>
                </div>
                <span className="text-green-600 font-bold text-lg ml-4">${project.budget}</span>
              </div>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                <span className="bg-gray-100 px-2 py-1 rounded">{project.category.name}</span>
                <span>{project._count.proposals} propuestas</span>
                <span className={`px-2 py-1 rounded ${project.status === "OPEN" ? "bg-green-100 text-green-700" : "bg-gray-100"}`}>
                  {project.status === "OPEN" ? "Abierto" : project.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}