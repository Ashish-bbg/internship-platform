"use client";

import { supabase } from "lib/supabase";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      console.log(data);
      setUser(data.user);
    }
    getUser();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
  }

  return (
    <div>
      {!user ? (
        <h1>
          Hello, you are not loggedIn pls{" "}
          <Link href="/login" className="text-blue-700 underline">
            Login
          </Link>
        </h1>
      ) : (
        <>
          <h1>Dashboard</h1>
          <p>Welcome: {user?.email}</p>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}
