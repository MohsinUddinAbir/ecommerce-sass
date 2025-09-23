import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { FiBarChart, FiLogIn, FiLogOut, FiUserPlus } from "react-icons/fi";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="fixed top-0 left-0 min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 p-4">
      <main className="fle gap-[32px] row-start-2 items-center justify-center sm:items-start">
        <h1 className="text-2xl text-center text-gray-100">Dashboard</h1>

        {session ? (
          <div className="mt-10 flex gap-4 items-center flex-col sm:flex-row">
            <Link
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
              href="/dashboard"
            >
              <FiBarChart className="mr-2" width={20} height={20} />
              Dashboard
            </Link>
            <button
              onClick={() => signOut({ redirectTo: "/" })}
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            >
              <FiLogOut className="mr-2" width={20} height={20} />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="mt-10 flex gap-4 items-center flex-col sm:flex-row">
            <Link
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
              href="/signin"
            >
              <FiLogIn className="mr-2" width={20} height={20} />
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            >
              <FiUserPlus className="mr-2" width={20} height={20} />
              Sign Up
            </Link>
          </div>
        )}
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
    </div>
  );
}
