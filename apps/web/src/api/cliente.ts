export async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} al pedir ${url}`);
  }

  const data: unknown = await response.json();
  return data;
}
