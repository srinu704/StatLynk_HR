import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-6">Welcome to StatLynk HR</h1>
      <p className="mb-4">HR, Payroll, and Employee Management System</p>
      <Link href="/dashboard" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
        Go to Dashboard
      </Link>
    </main>
  )
}
