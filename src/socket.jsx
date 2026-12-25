import {io} from 'socket.io-client'

export const initSocket = async () => {
    const options = {
        forceNew: true,
        reconnectAttempts: Infinity,
        timeout: 10000,
        transports: ['websocket','polling'],
    };
    return io(import.meta.env.VITE_BACKEND_URL||'http://localhost:5000', options);
}