import { auth } from "@/auth";
import SignInButton from "./components/SignInButton";
import UserDashboard from "./components/UserDashboard";

export default async function Home() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="w-full max-w-md px-6">
        {session?.user ? (
          <UserDashboard user={session.user} />
        ) : (
          <div className="rounded-lg bg-white p-8 shadow-xl dark:bg-gray-800">
            <div className="text-center">
              <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">
                Welcome
              </h1>
              <p className="mb-8 text-gray-600 dark:text-gray-400">
                Sign in with your Google account to continue
              </p>
              <SignInButton />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
