export const API_BASE = "https://restosoft-api.onrender.com/api";

// Panel de empleados: el token del empleado tiene prioridad.
export const TOKEN = localStorage.getItem("token") || localStorage.getItem("token_cliente");

// Páginas del cliente (panel-cliente, login/registro cliente, estilos):
// el token de cliente tiene prioridad. Si en este navegador también hay
// una sesión de empleado abierta, los endpoints de cliente deben seguir
// autenticando como cliente, no con el token del empleado.
export const TOKEN_CLIENTE = localStorage.getItem("token_cliente") || localStorage.getItem("token");

// Kiosco de asistencia por código de barras: si el backend tiene configurada
// restosoft.kiosco.api-key, guarda la clave UNA vez en el navegador del kiosco:
//   localStorage.setItem("kioscoApiKey", "LA_CLAVE_QUE_DEFINAS_EN_EL_BACK")
// Mientras el back no tenga clave configurada, este valor se ignora.
export const KIOSCO_API_KEY = localStorage.getItem("kioscoApiKey") || "";
