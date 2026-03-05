import Link from "next/link";

export default function CountryNotFound() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-8">
      <h1 className="mb-4 text-4xl font-extrabold text-gray-900 dark:text-white">
        País no encontrado
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        No se ha podido encontrar el país que buscas.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
