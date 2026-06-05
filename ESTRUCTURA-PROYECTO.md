# 📁 ESTRUCTURA DEL PROYECTO - EcoAventura Kids

## 🎯 Estructura Correcta (HTML + JavaScript Vanilla)

```
ecoaventura-kids/
│
├── 📂 public/                          ← CARPETA PRINCIPAL DEL JUEGO
│   ├── index.html                      ← Página principal (ÚNICA)
│   ├── styles.css                      ← Estilos principales
│   ├── styles-additional.css           ← Estilos adicionales (intro y tutorial)
│   └── game.js                         ← JavaScript del juego (ÚNICO)
│
├── 📄 server.js                        ← Servidor Node.js/Express
├── 📄 package-server.json              ← Dependencias del servidor
├── 📄 database.json                    ← Base de datos JSON (auto-generada)
│
├── 📖 README-COMPLETO.md               ← Documentación completa
├── 📖 MEJORAS-IMPLEMENTADAS.md         ← Mejoras recientes
└── 📖 INSTRUCCIONES.html               ← Guía visual

```


## ✅ Función de Cada Archivo

### 📂 Carpeta `public/`

Es la carpeta que contiene la aplicación web completa:

- **index.html**: Página HTML única con todas las pantallas
- **styles.css**: Todos los estilos CSS3 y animaciones
- **styles-additional.css**: Estilos para introducción videojuego y tutorial
- **game.js**: Todo el código JavaScript (audio, lógica, eventos)

### 📄 `server.js`

Servidor web que:
1. Sirve los archivos de la carpeta `public/` 
2. Proporciona API REST para guardar progreso
3. Gestiona la base de datos JSON

### 💾 Base de Datos

**Tipo:** JSON (archivo `database.json`)

NO usa MySQL. Usa un archivo JSON simple que se crea automáticamente.

```json
{
  "players": [],
  "progress": [],
  "sessions": [],
  "stats": {}
}
```

## 🚀 Cómo Funciona

```
1. Ejecutas: node server.js

2. El servidor:
   - Lee carpeta public/
   - Sirve index.html en http://localhost:3000
   - Crea database.json (si no existe)
   - Escucha peticiones API

3. El navegador:
   - Carga public/index.html
   - Aplica estilos (styles.css + styles-additional.css)
   - Ejecuta game.js (audio, animaciones, lógica)

4. La base de datos:
   - Guarda progreso en database.json
   - LocalStorage como respaldo offline
```

## 📝 Resumen Simple

### ¿Cuál index.html usar?
**`/public/index.html`** ← Este es el correcto

### ¿Hay base de datos?
**Sí, JSON** → archivo `database.json` (no MySQL)

### ¿Qué hace la carpeta public?
Contiene TODA la aplicación web (HTML + CSS + JS)

### ¿Para qué sirve el servidor?
Para servir los archivos de `public/` y guardar datos en JSON
