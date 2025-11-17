"use client";

import { signOut } from "next-auth/react";
import Image from "next/image";

interface User {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export default function UserDashboard({ user }: { user: User }) {
  return (
    <div className="rounded-lg bg-white p-8 shadow-xl dark:bg-gray-800">
      <div className="text-center">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back!
        </h2>

        {/* Profile Picture */}
        {user.image && (
          <div className="mb-6 flex justify-center">
            <div className="relative h-24 w-24 overflow-hidden rounded-full ring-4 ring-blue-500 ring-offset-4 dark:ring-offset-gray-800">
              <Image
                src={user.image}
                alt={user.name || "User"}
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}

        {/* User Info */}
        <div className="mb-6 space-y-3">
          {user.name && (
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Name
              </p>
              <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                {user.name}
              </p>
            </div>
          )}

          {user.email && (
            <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Email
              </p>
              <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                {user.email}
              </p>
            </div>
          )}
        </div>

        {/* Sign Out Button */}
        <button
          onClick={() => signOut()}
          className="w-full rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all cursor-pointer hover:bg-red-700 hover:shadow-lg"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
