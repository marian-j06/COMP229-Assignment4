import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const { PORT = 3000 } = process.env;
export default defineConfig({
plugins: [react()],
server: {
proxy: {
'/api': {
target: `http://localhost:${PORT}`,
changeOrigin: true,
},
'/auth': {
target: `http://localhost:${PORT}`,
changeOrigin: true,
},
},
},
// A4 Deployment: build the React app into ../dist/app so Express can serve it (same as the prof's deploy example)
build: {
emptyOutDir: true,
outDir: "../dist/app",
}})