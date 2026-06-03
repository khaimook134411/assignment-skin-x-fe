"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }
    setLoggedIn(true);
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("access_token");
    setLoggedIn(false);
    router.push("/login");
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-base font-semibold text-gray-900 hover:text-primary transition"
        >
          SkinX Assignment
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="text-sm text-gray-600 hover:text-red-600 transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
