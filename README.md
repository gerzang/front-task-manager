# Gestor de Tareas - Frontend (React + Vite + Tailwind CSS)

Este es el frontend para la aplicación **Gestor de Tareas**, diseñado para conectarse a una API REST local. Cuenta con una interfaz de usuario moderna, limpia y responsiva (estética oscura/glassmorphism) e incluye un dashboard de estadísticas, filtros en tiempo real y micro-interacciones.

---

## 🚀 Características del Sistema

- **CRUD de Tareas Completo**:
  - **Cargar Tareas (GET)**: Recupera las tareas existentes en el servidor al iniciar la app.
  - **Crear Tarea (POST)**: Agrega nuevas tareas con estado inicial pendiente.
  - **Alternar Estado (PUT)**: Cambia de manera interactiva el estado entre pendiente y completada.
  - **Eliminar Tarea (DELETE)**: Remueve la tarea seleccionada de la lista y del servidor.
- **Dashboard de Estadísticas**: Muestra el total de tareas, tareas completadas, pendientes y una barra de progreso porcentual dinámica.
- **Búsqueda y Filtros**: Filtrado rápido por estado (Todas, Pendientes, Completadas) y caja de búsqueda de texto en tiempo real.
- **Diseño Premium**: Paleta de colores oscuros moderna, scrollbar estilizada y animaciones sutiles.
- **Gestión de Errores y Carga**: Pantalla de carga mientras se conectan los datos y banner informativo con botón de reintento si el servidor se encuentra desconectado.

---

## 🛠️ Tecnologías Utilizadas

- **Core**: React 18 (JavaScript)
- **Herramienta de Compilación**: Vite
- **Estilos**: Tailwind CSS & PostCSS
- **Iconografía**: Lucide Icons
- **Tipografía**: Outfit (Google Fonts)

---

## 📋 Requisitos Previos

1. **Node.js** (versión 18 o superior recomendada) e **npm**.
2. **API REST Ejecutándose**: Debes tener el backend funcionando en `http://localhost:3001` con los siguientes endpoints disponibles:
   - `GET /tasks` - Obtener lista de tareas.
   - `POST /tasks` - Crear una tarea.
   - `PUT /tasks/:id` - Actualizar una tarea.
   - `DELETE /tasks/:id` - Eliminar una tarea.

---

## 💻 Instalación y Configuración

Sigue estos pasos para instalar y ejecutar el proyecto localmente:

### 1. Clonar o acceder al directorio del proyecto
Asegúrate de estar situado en la raíz del proyecto `front-task-manager`:
```bash
cd front-task-manager
```

### 2. Instalar dependencias
Instala los paquetes necesarios definidos en el `package.json`:
```bash
npm install
```

---

## ⚡ Ejecución en Desarrollo

Para iniciar el servidor de desarrollo local de Vite:

```bash
npm run dev
```

Una vez que se inicie, la consola te mostrará la URL local. Por defecto está configurado para ejecutarse en el puerto `3000`:
* Abrir en tu navegador: **`http://localhost:3000`**

*Nota: Asegúrate de que el backend en el puerto `3001` esté encendido para que el frontend pueda cargar e interactuar con las tareas de forma correcta.*

---

## 🏗️ Construcción para Producción

Si deseas compilar la aplicación para producción:

```bash
npm run build
```

Este comando optimizará y compilará todo el código en la carpeta `/dist`, lista para ser desplegada en cualquier servidor de hosting estático (Netlify, Vercel, etc.).

---

## 📂 Estructura Principal del Proyecto

```text
front-task-manager/
├── index.html          # Punto de entrada HTML y carga de fuentes.
├── tailwind.config.js  # Configuración de Tailwind CSS.
├── postcss.config.js   # Configuración de PostCSS.
├── vite.config.js      # Configuración del empaquetador Vite (Puerto 3000).
├── package.json        # Dependencias y scripts del proyecto.
└── src/
    ├── main.jsx        # Punto de entrada de renderizado de React.
    ├── index.css       # Hoja de estilos global, directivas Tailwind y animaciones.
    └── App.jsx         # Componente principal con lógica de estado, fetch y UI.
```