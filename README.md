# 🌳 Tree - Sistema de Gestión de Nodos Jerárquicos

Aplicación web desarrollada con Vue 3 y TypeScript para la gestión y visualización de estructuras de nodos jerárquicos con soporte multiidioma.

## 📋 Descripción

Tree es una aplicación moderna que permite crear, visualizar, navegar y eliminar nodos organizados en una estructura jerárquica tipo árbol. Incluye navegación por breadcrumbs, soporte para múltiples idiomas, y una interfaz intuitiva con manejo completo de errores.

## ✨ Características

- 🗂️ **Gestión de Nodos**: Crear, visualizar y eliminar nodos jerárquicos
- 🌐 **Multiidioma**: Soporte para múltiples idiomas con cambio dinámico
- 🧭 **Navegación por Breadcrumbs**: Navegación intuitiva entre niveles del árbol
- 🎨 **Interfaz Moderna**: Diseño limpio con iconos de Iconify
- ⚡ **Estados de Carga**: Indicadores visuales durante operaciones asíncronas
- ❌ **Manejo de Errores**: Sistema completo de alertas y validaciones en español
- ✅ **Confirmaciones**: Diálogos de confirmación para operaciones críticas
- 🔄 **Estado Reactivo**: Gestión de estado con Pinia
- 📱 **Responsive**: Diseño adaptable a diferentes tamaños de pantalla

## 🛠️ Tecnologías

- **[Vue 3](https://vuejs.org/)** - Framework JavaScript progresivo
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático para JavaScript
- **[Vite](https://vitejs.dev/)** - Build tool ultra rápido
- **[Pinia](https://pinia.vuejs.org/)** - Gestión de estado oficial de Vue
- **[Axios](https://axios-http.com/)** - Cliente HTTP para peticiones API
- **[Vue Multiselect](https://vue-multiselect.js.org/)** - Componente de selección múltiple
- **[Iconify](https://iconify.design/)** - Framework de iconos

## 📦 Requisitos Previos

- **Node.js**: v21.x
- **npm**: v9.x o superior (incluido con Node.js)

## 🚀 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/freiman-uribe/tree-front.git
   cd tree-front
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crear un archivo `.env` en la raíz del proyecto:
   ```env
   VITE_API_BASE_URL=https://api-graph.tests.grupoapok.com/api
   VITE_API_TIMEOUT=10000
   ```

4. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:5173`

## 📜 Scripts Disponibles

```bash
# Servidor de desarrollo con hot-reload
npm run dev

# Compilar para producción con verificación de tipos
npm run build

# Vista previa de la build de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
Tree/
├── public/              # Archivos estáticos públicos
├── src/
│   ├── assets/          # Recursos (imágenes, fuentes, etc.)
│   ├── components/
│   │   ├── atoms/       # Componentes básicos reutilizables
│   │   │   ├── BaseButton.vue
│   │   │   └── BaseLoader.vue
│   │   ├── Molecules/   # Componentes compuestos
│   │   │   ├── BaseBreadcrumb.vue
│   │   │   └── BaseList.vue
│   │   └── organism/    # Componentes complejos
│   │       └── BaseContent.vue
│   ├── config/
│   │   └── Api.ts       # Configuración cliente HTTP
│   ├── store/
│   │   └── node.store.ts # Store de Pinia para nodos
│   ├── types/
│   │   └── node.type.ts  # Definiciones TypeScript
│   ├── App.vue           # Componente raíz
│   ├── main.ts           # Punto de entrada
│   └── style.css         # Estilos globales
├── .env                  # Variables de entorno
├── index.html            # Archivo HTML principal
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración TypeScript
├── vite.config.ts        # Configuración Vite
└── README.md             # Este archivo
```

## 🏗️ Arquitectura Atomic Desing

### Componentes Atómicos
- **BaseButton**: Botón reutilizable con soporte para disabled y tipos
- **BaseLoader**: Spinner de carga con múltiples tamaños y colores

### Componentes Moleculares
- **BaseBreadcrumb**: Navegación por migas de pan con selector de idioma
- **BaseList**: Tarjeta de visualización de nodo individual

### Componentes Organismo
- **BaseContent**: Vista principal con grid de nodos y modal de creación

### Store (Pinia)
El store `node.store.ts` maneja:
- Estado de nodos y locales
- Operaciones CRUD de nodos
- Navegación por breadcrumbs
- Estados de carga y errores

## 🔧 Configuración de la API

La aplicación se conecta a una API REST configurada mediante variables de entorno:

- **Base URL**: Definida en `VITE_API_BASE_URL`
- **Timeout**: Configurado en `VITE_API_TIMEOUT` (milisegundos)

### Endpoints Utilizados

```typescript
GET    /nodes          // Obtener nodos raíz o por filtros
GET    /nodes?parent=:id // Obtener nodos hijos
POST   /node           // Crear nuevo nodo
DELETE /node/:id       // Eliminar nodo
GET    /locales        // Obtener idiomas disponibles
```

## 🎨 Personalización

### Colores CSS Variables

Los colores principales se definen en `src/style.css`:

```css
:root {
  --primary: #2563eb;
  --background: #ffffff;
  --foreground: #0f172a;
  --border: #00000014;
  --destructive: #ef4444;
  --success: #10b981;
  /* ... más variables */
}
```

### Fuentes

La aplicación utiliza la fuente **Inter** de Google Fonts, cargada en `index.html`.

## 🧪 Tipos TypeScript

Los tipos principales se definen en `src/types/node.type.ts`:

- **Node**: Estructura de un nodo del árbol
- **CreateNode**: Payload para crear nodos
- **Locale**: Estructura de idiomas
- **PropsButton**: Props para componentes de botón
- **PropsInput**: Props para componentes de input
- **Propsloader**: Props para componentes de loader

## 🐛 Manejo de Errores

El sistema incluye:
- ✅ Mensajes de error específicos en español
- ✅ Alertas visuales con iconos
- ✅ Validación de formularios
- ✅ Confirmaciones antes de eliminaciones
- ✅ Estados de carga durante operaciones
- ✅ Mapeo de códigos de estado HTTP

## 📄 Licencia

Este proyecto es privado y de uso interno.