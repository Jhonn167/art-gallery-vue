Art Institute Gallery - Prueba Técnica

Aplicación web moderna desarrollada con Vue 3 que consume la API del Art Institute of Chicago. El proyecto demuestra buenas prácticas de desarrollo frontend, manejo de estado global y pruebas automatizadas.

Características Principales
- Scroll Infinito: Implementación optimizada usando 'IntersectionObserver' para carga perezosa de datos.
- Búsqueda Dinámica: Buscador en tiempo real con 'debounce' (retraso) para minimizar llamadas a la API.
- Arquitectura Escalable: Uso de Pinia para gestión de estado y componentes modulares.
- UI Responsiva: Diseño adaptable construido con TailwindCSS.
- Calidad de Código: Tipado estático con TypeScript y pruebas E2E con Cypress.

Tecnologías Utilizadas
- Vue 3 (Composition API & Script Setup)
- TypeScript
- Pinia
- TailwindCSS
- Cypress
- Vite

Instalación y Ejecución

Sigue estos pasos para correr el proyecto localmente:

1. Clonar el repositorio:
   ```bash
   git clone <[https://github.com/Jhonn167/art-gallery-vue]>
   cd art-gallery-test

2. Instalar dependencias:

Bash
npm install

3. Correr en desarrollo:

Bash
npm run dev
La aplicación correrá generalmente en http://localhost:5173

4. Ejecutar pruebas E2E: Para verificar que todo funciona correctamente:

Bash
npx cypress open

Estructura del Proyecto

src/
├── components/     # Componentes reutilizables (ArtworkCard)
├── stores/         # Lógica de estado global (Pinia)
├── App.vue         # Vista principal y lógica de scroll/filtros
└── main.ts         # Punto de entrada y configuración.


