type Enviar = (
  metodo: 'PATCH' | 'POST',
  url: string,
  cuerpo: unknown,
) => Promise<unknown>;

export async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} al pedir ${url}`);
  }

  const data: unknown = await response.json();
  return data;
}

// Si el servidor mandó { mensaje }, usamos ese texto; si no, uno genérico.
async function mensajeDeError(res: Response, url: string): Promise<string> {
  const cuerpo: unknown = await res.json().catch(() => null);
  if (
    typeof cuerpo === 'object' &&
    cuerpo !== null &&
    'mensaje' in cuerpo &&
    typeof cuerpo.mensaje === 'string'
  ) {
    return cuerpo.mensaje;
  }
  return `HTTP ${res.status} al pedir ${url}`;
}

const enviarJson: Enviar = async (metodo, url, cuerpo) => {
  const res = await fetch(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo),
  });
  if (!res.ok) {
    throw new Error(await mensajeDeError(res, url));
  }

  return res.json();
};

export async function postJson(url: string, cuerpo: unknown): Promise<unknown> {
  return enviarJson('POST', url, cuerpo);
}

export async function patchJson(
  url: string,
  cuerpo: unknown,
): Promise<unknown> {
  return enviarJson('PATCH', url, cuerpo);
}
