import Link from "next/link";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 glass">
      <Link href="/" className="font-bold text-xl">StoxVera</Link>
      <div className="flex gap-4 text-sm">
        <Link href="/pricing">Pricing</Link>
        <Link href="/login">Login</Link>
        <Link href="/signup">Get Started</Link>
      </div>
    </nav>
  );
}
