import { getAllCountries } from "@/services/countries";
import CountryList from "@/components/CountryList";

export default async function HomePage() {
  const countries = await getAllCountries();

  const sorted = countries.sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <CountryList countries={sorted} />
    </main>
  );
}

