import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Internship Platform</h1>

      <Link href="/login">
        <button>Login</button>
      </Link>
    </div>
  );
}
