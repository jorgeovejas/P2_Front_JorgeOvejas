import { Country } from "@/types/country";

const BASE_URL = "https://restcountries.com/v3.1";

const LIST_FIELDS = "name,flags,population,region,cca3";
const DETAIL_FIELDS =
  "name,flags,population,region,subregion,capital,languages,currencies,borders,tld,area,timezones,continents,maps,cca3";

export async function getAllCountries(): Promise<Country[]> {
  const res = await fetch(`${BASE_URL}/all?fields=${LIST_FIELDS}`, {
    next: { revalidate: 86400 }, // Cache durante 24h
  });

  if (!res.ok) {
    throw new Error("Error al obtener los países");
  }

  return res.json();
}

export async function getCountriesByRegion(
  region: string
): Promise<Country[]> {
  const res = await fetch(
    `${BASE_URL}/region/${encodeURIComponent(region)}?fields=${LIST_FIELDS}`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) {
    throw new Error(`Error al obtener países de la región: ${region}`);
  }

  return res.json();
}

export async function getCountryByName(name: string): Promise<Country | null> {
  const res = await fetch(
    `${BASE_URL}/name/${encodeURIComponent(name)}?fullText=true&fields=${DETAIL_FIELDS}`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) {
    const resFallback = await fetch(
      `${BASE_URL}/name/${encodeURIComponent(name)}?fields=${DETAIL_FIELDS}`,
      { next: { revalidate: 86400 } }
    );

    if (!resFallback.ok) return null;

    const data: Country[] = await resFallback.json();
    return data[0] ?? null;
  }

  const data: Country[] = await res.json();
  return data[0] ?? null;
}

export async function getCountryByCode(code: string): Promise<Country | null> {
  const res = await fetch(
    `${BASE_URL}/alpha/${encodeURIComponent(code)}?fields=${DETAIL_FIELDS}`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) return null;

  const data: Country = await res.json();
  return data ?? null;
}

export async function getCountriesByCodes(
  codes: string[]
): Promise<Country[]> {
  if (codes.length === 0) return [];

  const res = await fetch(
    `${BASE_URL}/alpha?codes=${codes.join(",")}&fields=name,cca3,flags`,
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) return [];

  return res.json();
}
