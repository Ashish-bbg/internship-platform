import Link from "next/link";

export default function NavItem({ href, isActive, label }) {
  return (
    <li>
      <Link
        href={href}
        className={`px-4 py-2 rounded-lg transition-all duration-200 ${
          isActive
            ? "bg-white text-black"
            : "text-white/70 hover:text-white hover:bg-white/10"
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
