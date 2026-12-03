import { API_BASE, TOKEN } from "../consumo/config.js";
import { obtenerPerfilSesion } from "./sesionContext.js";
const WS_BASE = `${API_BASE.replace(/\/api\/?$/, "")}/ws-restosoft`;
let stompClient = null;
let subscribers = [];

export async function connectWebSocket(onMessageCallback) {
    subscribers.push(onMessageCallback);

    if (stompClient !== null && stompClient.connected) return;

    // Los tópicos son POR EMPRESA: /topic/cocina/{idEmpresa} y
    // /topic/notificaciones/{idEmpresa}. Antes todos los restaurantes
    // compartían /topic/cocina: cualquier empleado conectado veía los
    // pedidos de TODAS las empresas. La empresa sale del contexto de sesión
    // (único origen del perfilData); si la sesión es inválida ya redirige.
    const perfilData = await obtenerPerfilSesion();
    const idEmpresa = perfilData?.empresa?.id;
    if (!idEmpresa) {
        console.warn("WebSocket sin empresa de sesión: no se suscriben tópicos.");
        return;
    }

    const socket = new SockJS(WS_BASE);
    stompClient = Stomp.over(socket);
    stompClient.debug = null; 

    const headers = {
        'Authorization': `Bearer ${TOKEN}`
    };

    stompClient.connect(headers, function (frame) {
        console.log('Conectado a WebSocket: ' + frame);
        
        stompClient.subscribe(`/topic/cocina/${idEmpresa}`, function (message) {
            const data = JSON.parse(message.body);
            subscribers.forEach(cb => cb('COCINA', data));
        });

        stompClient.subscribe(`/topic/notificaciones/${idEmpresa}`, function (message) {
            const data = JSON.parse(message.body);
            subscribers.forEach(cb => cb('NOTIFICACION', data));
        });

    }, function (error) {
        console.error('Error en WebSocket:', error);
        stompClient = null;
        if (error && (error.includes('401') || error.includes('403') || error.includes('Denied'))) {
            console.warn("🚨 Token inválido o sin permisos para WebSocket. Conexión rechazada.");
        } else {
            setTimeout(() => connectWebSocket(onMessageCallback), 5000);
        }
    });
}

export function disconnectWebSocket() {
    if (stompClient !== null) {
        stompClient.disconnect();
    }
    console.log("Desconectado de WebSocket");
}