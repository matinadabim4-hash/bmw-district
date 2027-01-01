import Link from "next/link";

export function Header() {
  return (
    <header className="w-full border-b border-white/10 bg-[#090d14]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-black tracking-wider text-white">
          BMW <span className="text-blue-400">DISTRICT</span>
        </Link>
        <nav className="flex gap-5 text-sm text-slate-300">
          <Link href="/">Home</Link>
          <Link href="/garage">Garage</Link>
          <Link href="/reviews">Reviews</Link>
        </nav>
      </div>
    </header>
  );
}
