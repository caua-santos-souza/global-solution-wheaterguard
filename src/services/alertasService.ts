import client from "../api/index";

export async function analisarClima(lat: number, lon: number) {
  await client.get(`/clima/analisar?lat=${lat}&lon=${lon}`);
}

export async function getAlertasUsuario() {
  const { data } = await client.get("/usuario-alertas/usuario/me");
  return data;
  
}