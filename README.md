<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Tienda Deportiva - Apex Velocity Gear

Este proyecto es una aplicación web moderna para una tienda de artículos deportivos. Ofrece una experiencia de usuario interactiva con características avanzadas impulsadas por IA.

## Características Principales

*   **Catálogo de Productos**: Visualización atractiva de productos deportivos con tarjetas detalladas.
*   **ChatBot Inteligente**: Asistente virtual integrado (posiblemente impulsado por Gemini, según la configuración) para ayudar a los usuarios.
*   **Localizador de Tiendas**: Funcionalidad para encontrar tiendas físicas cercanas.
*   **Diseño Moderno**: Interfaz de usuario responsiva y estéticamente agradable.

## Tecnologías Utilizadas

*   **Frontend**: React, TypeScript, Vite
*   **Estilos**: CSS Moderno / Tailwind (según configuración)
*   **IA**: Integración con servicios de IA (Gemini)

## Cómo Ejecutarlo Localmente

Sigue estos pasos para levantar el proyecto en tu máquina local:

### Prerrequisitos
*   Node.js instalado en tu sistema.

### Pasos

1.  **Clonar el repositorio** (si aún no lo has hecho):
    ```bash
    git clone https://github.com/programador077/tienda-deportiva.git
    cd tienda-deportiva
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno**:
    *   Crea un archivo `.env.local` en la raíz del proyecto.
    *   Agrega tu clave API de Gemini (si es necesario para el ChatBot):
        ```env
        VITE_GEMINI_API_KEY=tu_clave_api_aqui
        ```

4.  **Iniciar el servidor de desarrollo**:
    ```bash
    npm run dev
    ```

5.  **Abrir en el navegador**:
    Visita `http://localhost:5173` (o el puerto que indique la terminal) para ver la aplicación.

## Despliegue

Este proyecto puede ser desplegado fácilmente en plataformas como Vercel o Netlify importando este repositorio.
