const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'database.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ==============================================
// INICIALIZAR BASE DE DATOS JSON
// ==============================================

async function initDatabase() {
    try {
        await fs.access(DB_FILE);
    } catch {
        // Si no existe, crear base de datos inicial
        const initialData = {
            players: [],
            sessions: [],
            progress: [],
            stats: {
                totalPlayers: 0,
                totalGames: 0,
                totalCorrectAnswers: 0,
                totalIncorrectAnswers: 0
            }
        };
        await fs.writeFile(DB_FILE, JSON.stringify(initialData, null, 2));
        console.log('✅ Base de datos JSON creada');
    }
}

// ==============================================
// FUNCIONES DE BASE DE DATOS
// ==============================================

async function readDatabase() {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
}

async function writeDatabase(data) {
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

// ==============================================
// API ENDPOINTS
// ==============================================

// GET: Obtener progreso de un jugador
app.get('/api/progress/:playerId', async (req, res) => {
    try {
        const db = await readDatabase();
        const progress = db.progress.find(p => p.playerId === req.params.playerId);
        
        if (progress) {
            res.json(progress);
        } else {
            res.status(404).json({ error: 'Progreso no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener progreso' });
    }
});

// POST: Guardar progreso
app.post('/api/progress', async (req, res) => {
    try {
        const db = await readDatabase();
        const progressData = req.body;
        
        // Generar ID único si no existe
        if (!progressData.playerId) {
            progressData.playerId = `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        }
        
        // Buscar progreso existente
        const existingIndex = db.progress.findIndex(p => p.playerId === progressData.playerId);
        
        if (existingIndex >= 0) {
            // Actualizar progreso existente
            db.progress[existingIndex] = {
                ...progressData,
                updatedAt: new Date().toISOString()
            };
        } else {
            // Crear nuevo progreso
            db.progress.push({
                ...progressData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
            db.stats.totalPlayers++;
        }
        
        // Actualizar estadísticas globales
        if (progressData.stats) {
            db.stats.totalCorrectAnswers += progressData.stats.correctAnswers || 0;
            db.stats.totalIncorrectAnswers += progressData.stats.incorrectAnswers || 0;
        }
        
        await writeDatabase(db);
        res.json({ success: true, playerId: progressData.playerId });
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar progreso' });
    }
});

// POST: Registrar sesión de juego
app.post('/api/session', async (req, res) => {
    try {
        const db = await readDatabase();
        const sessionData = {
            ...req.body,
            sessionId: `session_${Date.now()}`,
            timestamp: new Date().toISOString()
        };
        
        db.sessions.push(sessionData);
        db.stats.totalGames++;
        
        await writeDatabase(db);
        res.json({ success: true, sessionId: sessionData.sessionId });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar sesión' });
    }
});

// GET: Obtener estadísticas globales
app.get('/api/stats', async (req, res) => {
    try {
        const db = await readDatabase();
        res.json(db.stats);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

// GET: Obtener ranking de jugadores
app.get('/api/ranking', async (req, res) => {
    try {
        const db = await readDatabase();
        const ranking = db.progress
            .sort((a, b) => b.totalScore - a.totalScore)
            .slice(0, 10)
            .map((p, index) => ({
                position: index + 1,
                avatar: p.avatar,
                totalScore: p.totalScore,
                badges: p.badges.length,
                completedLevels: p.completedLevels.length
            }));
        
        res.json(ranking);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener ranking' });
    }
});

// GET: Obtener todas las sesiones
app.get('/api/sessions', async (req, res) => {
    try {
        const db = await readDatabase();
        res.json(db.sessions);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener sesiones' });
    }
});

// DELETE: Eliminar progreso de un jugador
app.delete('/api/progress/:playerId', async (req, res) => {
    try {
        const db = await readDatabase();
        db.progress = db.progress.filter(p => p.playerId !== req.params.playerId);
        
        await writeDatabase(db);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar progreso' });
    }
});

// ==============================================
// INICIAR SERVIDOR
// ==============================================

async function startServer() {
    await initDatabase();
    
    app.listen(PORT, () => {
        console.log('🎮 =============================================');
        console.log('🌍 EcoAventura Kids - Servidor Iniciado');
        console.log('🎮 =============================================');
        console.log(`📡 Servidor corriendo en http://localhost:${PORT}`);
        console.log(`📊 API disponible en http://localhost:${PORT}/api`);
        console.log(`💾 Base de datos: ${DB_FILE}`);
        console.log('🎮 =============================================');
    });
}

startServer().catch(console.error);
