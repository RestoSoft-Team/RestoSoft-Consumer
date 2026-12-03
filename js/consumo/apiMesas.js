import { API_BASE, TOKEN } from "../consumo/config.js";
const authHeader = { 'Authorization': `Bearer ${TOKEN}` };

export const api = {
  // tokenCliente: opcional. El panel del cliente lo pasa (TOKEN_CLIENTE)
  // para autenticar como cliente aunque exista también una sesión de
  // empleado abierta en el mismo navegador.
  obtenerMesas: async (tokenCliente = null) => {
    try {
      const response = await fetch(`${API_BASE}/mesas`, {
        headers: { Authorization: `Bearer ${tokenCliente || TOKEN}` }
      });
      if (!response.ok) throw new Error("Error al obtener mesas");
      return await response.json();
    } catch (error) {
      console.error("Fallo de API:", error);
      return [];
    }
  },
  obtenerZonas: async (tokenCliente = null) => {
    try {
      const response = await fetch(`${API_BASE}/zonas`, {
        headers: { Authorization: `Bearer ${tokenCliente || TOKEN}` }
      });
      if (!response.ok) throw new Error("Error al obtener zonas");
      return await response.json();
    } catch (error) {
      console.error("Fallo de API:", error);
      return [];
    }
  },
  intercambiarMesas: async (idMesaA, idMesaB) => {
    try {
      const response = await fetch(`${API_BASE}/mesas/${idMesaA}/${idMesaB}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeader }
      });
      if (!response.ok) throw new Error("Error en el servidor al intercambiar mesas");
      return true;
    } catch (error) {
      console.error("Fallo de API al transferir:", error);
      return false;
    }
  }
};
