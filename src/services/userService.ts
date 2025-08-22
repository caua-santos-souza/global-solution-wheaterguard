import client from "../api/index";

export async function getUserMe() {
  const { data } = await client.get("/usuarios/me");
  return data;
}

export async function updateUser(id: string, body: any) {
  const { data } = await client.put(`/usuarios/${id}`, body);
  return data;
}

export async function deleteUser(id: string) {
  await client.delete(`/usuarios/${id}`);
}