import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-[#1a1a2e]">
          Bienvenido, {session.user?.name}
        </h1>
        <p className="text-gray-500 mt-2">Rol: {(session.user as any).role}</p>
      </div>
    </div>
  )
}
