import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        port: 3000, // Your frontend dashboard runs here
        proxy: {
            // Whenever frontend hits "/api", send it to the Express backend
            '/api': {
                target: 'http://localhost:5000',
                changeOrigin: true,
            }
        }
    }
});