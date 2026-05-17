import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-5xl font-bold mb-6">Welcome to TaskFlow</h1>
      <p className="text-xl mb-8 max-w-xl text-center">
        The simplest way to manage your tasks and projects. Sign up today and get organized!
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-3 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Sign In
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 rounded bg-white text-blue-600 border border-blue-600 hover:bg-gray-50 transition dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-blue-400 dark:border-blue-400"
        >
          Sign Up
        </Link>
      </div>
    </main>
  );
}
