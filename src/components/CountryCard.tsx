import Image from "next/image";
import Link from "next/link";
import { Country } from "@/types/country";

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <Link
      href={`/country/${encodeURIComponent(country.name.common)}`}
      className="group block overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-gray-800"
    >
      <div className="relative h-40 w-full overflow-hidden">
        <Image
          src={country.flags.svg || country.flags.png}
          alt={country.flags.alt || `Bandera de ${country.name.common}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      <div className="p-5">
        <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-white truncate">
          {country.name.common}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="font-semibold text-gray-800 dark:text-gray-200">
            Población:
          </span>{" "}
          {country.population.toLocaleString("es-ES")}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          <span className="font-semibold text-gray-800 dark:text-gray-200">
            Región:
          </span>{" "}
          {country.region}
        </p>
      </div>
    </Link>
  );
}
