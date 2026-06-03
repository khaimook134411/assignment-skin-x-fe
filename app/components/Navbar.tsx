"use client";

import { getProfile, UserProfile } from "@/lib/api/auth";
import { IconBrandDeno } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [myProfile, setMyProfile] = useState<UserProfile | null>(null);
  const [isOpenOverlay, setIsOpenOverlay] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("access_token");
    router.push("/login");
  }

  const fetchProfile = async () => {
    try {
      const profile = await getProfile();
      setMyProfile(profile);
    } catch {
      localStorage.removeItem("access_token");
      router.push("/login");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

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
          <div
            onClick={() => {
              setIsOpenOverlay(!isOpenOverlay);
            }}
            className="p-1 rounded-full text-gray-600 hover:text-primary transition relative"
          >
            <IconBrandDeno />
            {isOpenOverlay && (
              <div className="absolute top-10 right-0 bg-white border border-gray-200 rounded-lg shadow-lg">
                <div className="p-4">
                  <p className="text-sm font-medium text-gray-900">
                    {myProfile?.fullname}
                  </p>
                  <p className="text-xs font-medium text-gray-600">
                    {myProfile?.email}
                  </p>
                </div>

                <button
                  onClick={handleLogout}
                  className="text-sm w-full text-gray-600 hover:text-red-600 transition cursor-pointer border-t border-gray-200 py-2 px-4 text-left"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
