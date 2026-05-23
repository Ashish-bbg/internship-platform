"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavItem from "./NavItem";
import { useEffect, useState } from "react";
import { supabase } from "lib/supabase";

export default function Navbar() {
  const pathName = usePathname();
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Internships", href: "/internships" },
    { label: "Verify", href: "/verify" },
    { label: "Dashboard", href: "/dashboard" },
  ];

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  async function loginWithGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard",
      },
    });
  }

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    }

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      },
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  async function logout() {
    await supabase.auth.signOut();
  }

  return (
    <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link
          href="/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <Image
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-7"
            alt="Flowbite Logo"
            width={100}
            height={100}
          />
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
            Flowbite
          </span>
        </Link>
        <div className="relative inline-flex items-center md:order-2">
          {user ? (
            <div className="relative">
              <button onClick={() => setOpen(!open)}>
                <Image
                  src={user.user_metadata.avatar_url}
                  alt="profile photo"
                  width={40}
                  height={40}
                  className="rounded-full cursor-pointer border border-gray-300"
                />
              </button>

              {open && (
                <div className="absolute right-0 mt-3 w-52 bg-white border border-gray-200 rounded-xl shadow-lg p-2">
                  <div className="px-3 py-2 border-b">
                    <p className="font-semibold text-sm">
                      {user.user_metadata.full_name}
                    </p>

                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>

                  <div className="mt-2 flex flex-col">
                    <Link
                      href="/certificates"
                      className="px-3 py-2 rounded-lg hover:bg-gray-100 transition"
                    >
                      My Certificates
                    </Link>

                    <button
                      onClick={logout}
                      className="text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={loginWithGoogle}
              type="button"
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all duration-200"
            >
              Login with Google
            </button>
          )}
        </div>

        <div
          className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
          id="navbar-cta"
        >
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            {navLinks.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                label={item.label}
                isActive={pathName === item.href}
              />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
