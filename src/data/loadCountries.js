export async function loadCountries() {
  const response = await fetch('/countries.json');

  if (!response.ok) {
    throw new Error('countries-load-failed');
  }

  return response.json();
}
