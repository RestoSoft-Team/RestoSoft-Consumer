export const API_BASE = "http://localhost:8080/api";

// Panel de empleados: el token del empleado tiene prioridad.
export const TOKEN = localStorage.getItem("token") || localStorage.getItem("token_cliente");

// Páginas del cliente (panel-cliente, login/registro cliente, estilos):
// el token de cliente tiene prioridad. Si en este navegador también hay
// una sesión de empleado abierta, los endpoints de cliente deben seguir
// autenticando como cliente, no con el token del empleado.
export const TOKEN_CLIENTE = localStorage.getItem("token_cliente") || localStorage.getItem("token");
