"use client"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link href="/" className="text-green-600 font-bold text-xl">
        Workana
      </Link>

      <div className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-gray-600">Hola, {session.user?.name}</span>
            <Link href="/dashboard" className="text-sm text-gray-700 hover:text-green-600">
              Dashboard
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-1.5 rounded-lg transition"
            >
              Salir
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm text-gray-700 hover:text-green-600">
              Iniciar sesión
            </Link>
            <Link href="/register" className="text-sm bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-lg transition">
              Registrarse
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}