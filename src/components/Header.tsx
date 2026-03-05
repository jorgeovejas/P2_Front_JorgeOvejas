import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm dark:bg-gray-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" className="text-xl font-extrabold text-gray-900 dark:text-white hover:opacity-80 transition-opacity">
          Países del Mundo
        </Link>
      </div>
    </header>
  );
}
