# 🌍 EcoAventura Kids - Aplicación Educativa de Reciclaje

## 📋 Descripción

**EcoAventura Kids** es una aplicación web educativa para niños de 3-6 años que enseña la clasificación de residuos según la normativa colombiana (Resolución 2184 de 2019). Desarrollada siguiendo las especificaciones del proyecto SGI 3807 del grupo TICES y el marco pedagógico del MEN (Documento No. 20).

### ✨ Características Principales

- ✅ **100% HTML5, CSS3 y JavaScript Vanilla** (sin frameworks)
- ✅ **5 Avatares Divertidos**: León 🦁, Tortuga 🐢, Colibrí 🐦, Panda 🐼, Delfín 🐬
- ✅ **Sistema de Audio Completo**: Narraciones, sonidos de acierto/error, música de victoria y aplausos
- ✅ **Interfaz sin Texto**: Diseñada para niños no lectores con iconos y emojis
- ✅ **Animaciones CSS3**: Más de 20 animaciones fluidas y atractivas
- ✅ **Sistema Drag & Drop**: Funciona en táctil y mouse
- ✅ **Base de Datos JSON**: API REST para persistencia de datos
- ✅ **Sistema de Logros**: Insignias digitales por progreso
- ✅ **Módulo Docente**: Estadísticas de aciertos/errores
- ✅ **Responsive**: Funciona en móviles, tablets y escritorio
- ✅ **Offline-First**: LocalStorage con sincronización opcional

## 🎨 Código de Colores (Resolución 2184/2019)

- **⚪ BLANCO**: Residuos Aprovechables (plástico, cartón, papel, vidrio, latas)
- **🟢 VERDE**: Residuos Orgánicos (cáscaras, frutas, restos de comida)
- **⚫ NEGRO**: Residuos No Aprovechables (papel higiénico, servilletas sucias)

## 📁 Estructura del Proyecto

```
ecoaventura-kids/
│
├── public/                    # Archivos públicos del frontend
│   ├── index.html            # HTML principal con 7 pantallas
│   ├── styles.css            # CSS3 con animaciones
│   └── game.js               # JavaScript con sistema de audio
│
├── server.js                 # Servidor Node.js/Express
├── package-server.json       # Dependencias del servidor
├── database.json            # Base de datos JSON (generada automáticamente)
└── README-COMPLETO.md       # Esta documentación

```

## 🚀 Instalación y Uso

### Requisitos Previos

- Node.js 14+ instalado
- Navegador moderno (Chrome, Firefox, Edge, Safari)

### Paso 1: Instalar Dependencias

```bash
# Navegar a la carpeta del proyecto
cd ecoaventura-kids

# Instalar dependencias del servidor
npm install express cors
npm install --save-dev nodemon
```

### Paso 2: Iniciar el Servidor

```bash
# Modo desarrollo (con auto-reload)
npx nodemon server.js

# O modo producción
node server.js
```

El servidor se iniciará en `http://localhost:3000`

### Paso 3: Abrir la Aplicación

Abrir en el navegador:
```
http://localhost:3000
```

## 🎮 Cómo Jugar

### Para Niños

1. **👋 Bienvenida**: Presionar el botón "¡JUGAR!" (escuchará narración de bienvenida)
2. **🦁 Seleccionar Avatar**: Elegir su guardián favorito (cada uno tiene narración)
3. **📚 Tutorial Interactivo**: Aprender los 3 tipos de contenedores con audio explicativo
4. **🗺️ Mapa de Misiones**: Seleccionar nivel (1: 5 items, 2: 8 items, 3: 11 items)
5. **🎯 Jugar**: Arrastrar residuos al contenedor correcto
   - ✅ **Acierto**: Sonido de éxito + narración de felicitación
   - ❌ **Error**: Sonido de error + narración de ánimo para reintentar
6. **🎉 Celebración**: Al completar el nivel:
   - Música de victoria 🎵
   - Aplausos 👏
   - Confeti animado
   - Insignias ganadas

### Para Docentes

1. Presionar botón "Estadísticas" (📊) en la pantalla de bienvenida
2. Ver datos pedagógicos:
   - ✅ Respuestas correctas
   - ❌ Respuestas incorrectas
   - 📝 Total de intentos
   - 🎯 Precisión (%)
   - 🏅 Insignias ganadas
3. Opción de reiniciar progreso

## 🔊 Sistema de Audio

### Características de Audio

- **🎙️ Text-to-Speech (TTS)**: Narraciones en español usando la API del navegador
- **🎵 Sonidos Sintetizados**: Generados con Web Audio API
- **🔇 Control Manual**: Botón para activar/desactivar audio (esquina superior derecha)

### Mensajes Narrados

- Bienvenida al juego
- Descripción de cada avatar
- Explicación de cada contenedor en el tutorial
- Instrucciones del juego
- Mensajes de acierto (4 variaciones)
- Mensajes de error (3 variaciones)
- Pistas auditivas
- Celebración al completar nivel

### Efectos de Sonido

- ✅ **Acierto**: Melodía ascendente (Do-Mi-Sol)
- ❌ **Error**: Sonido descendente
- 🖱️ **Clic**: Tono breve
- 🎵 **Victoria**: Melodía completa de celebración
- 👏 **Aplausos**: Ruido blanco simulado

## 💾 API REST (Base de Datos JSON)

### Endpoints Disponibles

#### 1. Guardar Progreso
```http
POST /api/progress
Content-Type: application/json

{
  "avatar": "lion",
  "currentLevel": 2,
  "totalScore": 150,
  "badges": ["first-steps", "perfect-score"],
  "completedLevels": [1],
  "stats": {
    "correctAnswers": 15,
    "incorrectAnswers": 2,
    "totalAttempts": 17
  }
}
```

#### 2. Obtener Progreso
```http
GET /api/progress/:playerId
```

#### 3. Obtener Estadísticas Globales
```http
GET /api/stats
```

#### 4. Obtener Ranking Top 10
```http
GET /api/ranking
```

#### 5. Registrar Sesión
```http
POST /api/session

{
  "playerId": "player_123",
  "level": 1,
  "score": 50,
  "duration": 180
}
```

#### 6. Eliminar Progreso
```http
DELETE /api/progress/:playerId
```

### Sincronización de Datos

- **LocalStorage**: Datos guardados localmente en el navegador
- **Sincronización Automática**: Al guardar progreso, se intenta sincronizar con el servidor
- **Modo Offline**: Si no hay conexión, funciona solo con LocalStorage

## 🎯 Sistema de Insignias

| Insignia | Icono | Criterio |
|----------|-------|----------|
| Primeros Pasos | ⭐ | Completar Nivel 1 |
| Héroe del Reciclaje | 🏆 | Obtener alto puntaje |
| Guardián Eco | 🌟 | Completar Nivel 3 |
| Puntaje Perfecto | 💫 | Completar nivel sin errores |
| Maestro de Nivel | 🎖️ | Completar todos los niveles |

## 🎨 Animaciones CSS3

### Tipos de Animaciones

1. **bounce**: Rebote vertical
2. **pulse**: Pulsación suave
3. **wiggle**: Movimiento de lado a lado
4. **rotate**: Rotación 360°
5. **float**: Flotación libre
6. **sparkle**: Brillo parpadeante
7. **rainbow**: Efecto arcoíris
8. **slide-in**: Entrada deslizante
9. **zoom-in**: Entrada con zoom
10. **confetti-fall**: Caída de confeti

### Clases Disponibles

```css
.bounce            /* Rebote continuo */
.pulse-grow        /* Pulsación con crecimiento */
.wiggle           /* Movimiento lateral */
.rotate           /* Rotación continua */
.hover-grow       /* Crece al pasar el mouse */
.rainbow-text     /* Texto con efecto arcoíris */
.float-bounce     /* Flotación con rebote */
```

## 📱 Responsive Design

### Breakpoints

- **Desktop**: > 768px (pantalla completa)
- **Tablet**: 481px - 768px (ajustes moderados)
- **Mobile**: ≤ 480px (interfaz simplificada)

### Adaptaciones Móviles

- Tamaños de fuente reducidos
- Contenedores más pequeños
- Grid adaptativo para avatares
- Botones más grandes para toques
- Espaciado optimizado

## 🛠️ Tecnologías Utilizadas

### Frontend
- HTML5 Semántico
- CSS3 (Flexbox, Grid, Animations)
- JavaScript ES6+ (Vanilla)
- Web Audio API
- Speech Synthesis API
- LocalStorage API
- Drag & Drop API
- Touch Events

### Backend
- Node.js
- Express.js
- CORS
- File System (fs)
- JSON Database

## 📊 Configuración Pedagógica

### Niveles de Dificultad

| Nivel | Items | Descripción |
|-------|-------|-------------|
| 1 - Principiante | 5 | Introducción básica |
| 2 - Intermedio | 8 | Consolidación |
| 3 - Avanzado | 11 | Dominio completo |

### Sistema de Puntuación

- **Acierto**: +10 puntos
- **Error**: -3 puntos
- **Mínimo**: 0 puntos (no puede ser negativo)

### Pistas Automáticas

- Después de 15 segundos sin respuesta
- Contenedor correcto se ilumina
- Mensaje auditivo: "Mira el brillo. Este es el contenedor correcto"
- Duración de la pista: 4 segundos

## 🔧 Personalización

### Agregar Nuevos Residuos

Editar `public/game.js`:

```javascript
const WASTE_ITEMS = [
    {
        id: 'nuevo-item',
        name: 'Nombre del residuo',
        type: 'recyclable', // o 'organic' o 'non-recyclable'
        imageUrl: 'https://url-de-imagen.com/imagen.jpg'
    },
    // ... más items
];
```

### Cambiar Mensajes de Audio

Editar `public/game.js`:

```javascript
const AUDIO_MESSAGES = {
    correct: [
        '¡Tu mensaje personalizado!',
        // ... más mensajes
    ],
    incorrect: [
        '¡Mensaje de ánimo personalizado!',
        // ... más mensajes
    ]
};
```

### Modificar Narraciones

Editar `public/game.js`:

```javascript
const NARRATIONS = {
    welcome: 'Tu mensaje de bienvenida personalizado',
    // ... más narraciones
};
```

## 🐛 Solución de Problemas

### El audio no funciona

1. Verificar que el botón de audio esté activado (🔊)
2. Algunos navegadores requieren interacción del usuario primero
3. Verificar permisos del navegador para audio
4. Probar en Chrome/Firefox (mejor compatibilidad)

### Las imágenes no cargan

1. Verificar conexión a Internet
2. Las imágenes usan Unsplash (requiere conexión)
3. Para modo offline, reemplazar URLs con imágenes locales

### El drag & drop no funciona en móvil

1. El juego usa touch events para móviles
2. Verificar que el navegador soporte touch
3. Probar con diferentes gestos de arrastre

### La base de datos no guarda

1. Verificar que el servidor esté corriendo
2. Revisar consola del navegador por errores
3. Los datos se guardan en LocalStorage aunque el servidor falle

## 📈 Mejoras Futuras Sugeridas

- [ ] Más avatares (10+)
- [ ] Más niveles (5+)
- [ ] Sistema de recompensas animadas
- [ ] Mini-juegos adicionales
- [ ] Integración con MySQL real
- [ ] Panel de administración docente
- [ ] Exportar reportes PDF
- [ ] Multi-idioma
- [ ] Modo multijugador
- [ ] Realidad aumentada (AR)

## 👥 Créditos

- **Proyecto**: SGI 3807 - Grupo TICES
- **Marco Pedagógico**: MEN Colombia (Documento No. 20)
- **Normativa**: Resolución 2184 de 2019
- **Imágenes**: Unsplash (uso educativo)

## 📄 Licencia

Este proyecto es de código abierto para fines educativos.

## 📞 Soporte

Para soporte técnico o preguntas:
- Revisar este README
- Consultar comentarios en el código
- Contactar al equipo TICES

---

**¡Gracias por usar EcoAventura Kids! 🌍♻️🌟**

*Juntos creamos un futuro más verde* 🌱
