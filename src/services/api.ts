const API_URL = "http://10.139.76.33/api";

type ApiUser = { name: string | null; email: string | null };

async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Não foi possível conectar ao servidor. Confira se o MVC está rodando e se o celular está na mesma rede Wi-Fi.",
    );
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      result.message ?? "Não foi possível concluir a solicitação.",
    );
  }
  return result as T;
}

export function register(name: string, email: string, password: string) {
  return post<ApiUser>("/auth/register", { name, email, password });
}

export function login(email: string, password: string) {
  return post<ApiUser>("/auth/login", { email, password });
}
