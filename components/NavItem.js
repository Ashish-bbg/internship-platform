import Link from "next/link";

export default function NavItem({ href, isActive, label }) {
  return (
    <li>
      <Link
        href={href}
        className={`px-4 py-2 rounded-lg transition-all duration-200 ${
          isActive
            ? "bg-black text-white"
            : "text-gray-600 hover:bg-gray-100 hover:text-black"
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
