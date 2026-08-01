# DINAX TECH — Landing page

Landing page estática para **DINAX TECH**, venta de accesorios para celulares y
productos tecnológicos en San Miguel de Tucumán. Hecha con **Vite + React +
JavaScript + CSS tradicional**, sin backend, sin base de datos y sin librerías
de animación.

## 1. Instalar Node.js

Descargá e instalá Node.js (versión 18 o superior) desde https://nodejs.org

Para verificar que quedó instalado, abrí una terminal y corré:

```bash
node -v
npm -v
```

## 2. Abrir el proyecto en Visual Studio Code

1. Abrí Visual Studio Code.
2. Andá a `Archivo > Abrir carpeta...` y seleccioná la carpeta `dinax-tech`.

## 3. Abrir una terminal

Dentro de VS Code: `Terminal > Nueva terminal` (o `Ctrl + ñ` / `Ctrl + backtick`).

## 4. Instalar dependencias

```bash
npm install
```

## 5. Ejecutar el proyecto en modo desarrollo

```bash
npm run dev
```

Esto levanta un servidor local (normalmente en `http://localhost:5173`).

## 6. Generar la versión final (producción)

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para publicar.

## 7. Probar la versión compilada

```bash
npm run preview
```

## 8. Desplegar en Vercel

1. Subí el proyecto a un repositorio de GitHub.
2. En Vercel, importá el repositorio.
3. Configuración:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`

## 9. Desplegar en Render (Static Site)

1. En Render, creá un nuevo **Static Site**.
2. Conectá el repositorio.
3. Configuración:
   - **Build command:** `npm install && npm run build`
   - **Publish directory:** `dist`

## 10. Dónde modificar cada cosa

Todo el contenido vive en dos archivos:

- **`src/App.jsx`**: textos, secciones, categorías, productos, beneficios,
  datos de contacto, número de WhatsApp y links a redes sociales. Al principio
  del archivo están las constantes `WHATSAPP_NUMBER`, `SOCIAL_LINKS`,
  `CATEGORIES`, `PRODUCTS` y `BENEFITS` — modificá ahí para actualizar el
  contenido sin tocar el resto del código.
- **`src/styles.css`**: colores, tipografía, espaciados y animaciones. Los
  colores principales están definidos como variables al inicio del archivo
  (`:root`), por ejemplo `--orange` para el color naranja de marca.
- **`public/favicon.svg`**: ícono de la pestaña del navegador.

No hace falta tocar `index.html`, `main.jsx` ni `vite.config.js` para
actualizar contenido.
