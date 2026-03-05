import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByName, getCountriesByCodes } from "@/services/countries";

interface CountryPageProps {
  params: Promise<{ name: string }>;
}

export default async function CountryPage({ params }: CountryPageProps) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);

  const country = await getCountryByName(decodedName);

  if (!country) {
    notFound();
  }

  const borderCountries = country.borders
    ? await getCountriesByCodes(country.borders)
    : [];

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ""}`)
        .join(", ")
    : "N/A";

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-2.5 text-sm font-medium text-gray-900 shadow-md transition-all hover:shadow-lg dark:bg-gray-800 dark:text-white"
      >
        Volver
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={country.flags.svg || country.flags.png}
            alt={country.flags.alt || `Bandera de ${country.name.common}`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <h1 className="mb-6 text-3xl font-extrabold text-gray-900 dark:text-white">
            {country.name.common}
          </h1>

          <div className="space-y-2">
            <DetailItem label="Nombre oficial" value={country.name.official} />
            <DetailItem
              label="Capital"
              value={country.capital?.join(", ") || "N/A"}
            />
            <DetailItem label="Subregión" value={country.subregion || "N/A"} />
            <DetailItem label="Idiomas" value={languages} />
            <DetailItem label="Monedas" value={currencies} />
          </div>

          {borderCountries.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Países fronterizos:
              </h2>
              <div className="flex flex-wrap gap-2">
                {borderCountries.map((border) => (
                  <Link
                    key={border.cca3}
                    href={`/country/${encodeURIComponent(border.name.common)}`}
                    className="rounded-md bg-white px-4 py-1.5 text-sm text-gray-700 shadow transition-all hover:shadow-md hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-sm text-gray-600 dark:text-gray-300">
      <span className="font-semibold text-gray-900 dark:text-white">
        {label}:{" "}
      </span>
      {value}
    </p>
  );
}
