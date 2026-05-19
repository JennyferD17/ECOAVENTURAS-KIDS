// MOTOR DE JUEGO INTERACTIVO 3D
class ParticleSystem {
    constructor() {
        this.particles = [];
    }
    createExplosion(x, y, color = '#10b981') {
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 * i) / 12;
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * 5,
                vy: Math.sin(angle) * 5,
                life: 1,
                color,
                size: Math.random() * 4 + 2
            });
        }
    }
    update() {
        this.particles = this.particles.filter(p => {
            p.life -= 0.02;
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2;
            return p.life > 0;
        });
    }
    draw(ctx) {
        this.particles.forEach(p => {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
    }
}

class SoundManager {
    constructor() {
        this.sounds = {};
        this.isMuted = false;
        this.initializeSounds();
    }
    initializeSounds() {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    playTone(frequency, duration) {
        if (this.isMuted) return;
        const ctx = this.audioContext;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    }
    playNarration(text) {
        if (!('speechSynthesis' in window) || this.isMuted) return;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.9;
        utterance.pitch = 1.2;
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
    }
    toggle() {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }
}

class InteractiveEnvironment {
    constructor(canvasId, level = 1) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.level = level;
        this.particles = new ParticleSystem();
        this.soundManager = new SoundManager();
        this.setupLevel();
        this.attachEventListeners();
        this.animate();
    }
    setupLevel() {
        this.canvas.width = 800;
        this.canvas.height = 600;
        this.bins = this.createBins();
        this.createLevelContent();
    }
    createLevelContent() {
        if (this.level === 1) this.createParkLevel();
        else if (this.level === 2) this.createBeachLevel();
        else if (this.level === 3) this.createForestLevel();
    }
    createParkLevel() {
        this.background = { type: 'park', elements: [
            { type: 'tree', x: 100, y: 150, size: 80 },
            { type: 'tree', x: 700, y: 180, size: 70 }
        ]};
        this.scatteredItems = [
            { type: 'plastic-bottle', x: 150, y: 200, category: 'recyclable', originalX: 150, originalY: 200 },
            { type: 'banana-peel', x: 300, y: 250, category: 'organic', originalX: 300, originalY: 250 },
            { type: 'tissue', x: 500, y: 180, category: 'non-recyclable', originalX: 500, originalY: 180 },
            { type: 'paper', x: 400, y: 350, category: 'recyclable', originalX: 400, originalY: 350 },
            { type: 'apple-core', x: 600, y: 300, category: 'organic', originalX: 600, originalY: 300 }
        ];
    }
    createBeachLevel() {
        this.background = { type: 'beach', elements: [
            { type: 'palm', x: 100, y: 200 },
            { type: 'palm', x: 700, y: 220 }
        ]};
        this.scatteredItems = [
            { type: 'glass-bottle', x: 200, y: 250, category: 'recyclable', originalX: 200, originalY: 250 },
            { type: 'aluminum-can', x: 350, y: 280, category: 'recyclable', originalX: 350, originalY: 280 },
            { type: 'food-scraps', x: 500, y: 300, category: 'organic', originalX: 500, originalY: 300 },
            { type: 'orange-peel', x: 600, y: 260, category: 'organic', originalX: 600, originalY: 260 },
            { type: 'dirty-napkin', x: 400, y: 350, category: 'non-recyclable', originalX: 400, originalY: 350 },
            { type: 'cardboard-box', x: 700, y: 320, category: 'recyclable', originalX: 700, originalY: 320 },
            { type: 'tissue', x: 250, y: 380, category: 'non-recyclable', originalX: 250, originalY: 380 },
            { type: 'paper', x: 550, y: 350, category: 'recyclable', originalX: 550, originalY: 350 }
        ];
    }
    createForestLevel() {
        this.background = { type: 'forest', elements: [
            { type: 'tree', x: 50, y: 100, size: 100 },
            { type: 'tree', x: 200, y: 80, size: 90 },
            { type: 'tree', x: 700, y: 120, size: 95 }
        ]};
        this.scatteredItems = [
            { type: 'plastic-bottle', x: 150, y: 300, category: 'recyclable', originalX: 150, originalY: 300 },
            { type: 'banana-peel', x: 300, y: 280, category: 'organic', originalX: 300, originalY: 280 },
            { type: 'glass-bottle', x: 450, y: 250, category: 'recyclable', originalX: 450, originalY: 250 },
            { type: 'food-scraps', x: 250, y: 350, category: 'organic', originalX: 250, originalY: 350 },
            { type: 'aluminum-can', x: 550, y: 300, category: 'recyclable', originalX: 550, originalY: 300 },
            { type: 'tissue', x: 600, y: 320, category: 'non-recyclable', originalX: 600, originalY: 320 },
            { type: 'orange-peel', x: 400, y: 380, category: 'organic', originalX: 400, originalY: 380 },
            { type: 'cardboard-box', x: 700, y: 350, category: 'recyclable', originalX: 700, originalY: 350 },
            { type: 'paper', x: 100, y: 400, category: 'recyclable', originalX: 100, originalY: 400 },
            { type: 'dirty-napkin', x: 500, y: 380, category: 'non-recyclable', originalX: 500, originalY: 380 }
        ];
    }
    createBins() {
        const binHeight = 120, binWidth = 80, bottomY = this.canvas.height - binHeight;
        return [
            { x: 80, y: bottomY, width: binWidth, height: binHeight, color: '#ffffff', type: 'recyclable', label: '♻️', items: [] },
            { x: 200, y: bottomY, width: binWidth, height: binHeight, color: '#22c55e', type: 'organic', label: '🌱', items: [] },
            { x: 320, y: bottomY, width: binWidth, height: binHeight, color: '#000000', type: 'non-recyclable', label: '🚫', items: [] }
        ];
    }
    attachEventListeners() {
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
    }
    handleMouseDown(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        this.draggingItem = this.getItemAt(x, y);
        if (this.draggingItem) {
            this.dragOffset = { x: x - this.draggingItem.x, y: y - this.draggingItem.y };
            this.draggingItem.isDragging = true;
            this.soundManager.playTone(783.99, 0.08);
        }
    }
    handleMouseMove(e) {
        if (this.draggingItem) {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            this.draggingItem.x = x - this.dragOffset.x;
            this.draggingItem.y = y - this.dragOffset.y;
        }
    }
    handleMouseUp(e) {
        if (this.draggingItem) {
            this.draggingItem.isDragging = false;
            this.checkDropOnBin(this.draggingItem);
            this.draggingItem = null;
        }
    }
    getItemAt(x, y) {
        for (let i = this.scatteredItems.length - 1; i >= 0; i--) {
            const item = this.scatteredItems[i];
            if (!item.placed) {
                const dist = Math.hypot(x - item.x, y - item.y);
                if (dist < 30) return item;
            }
        }
        return null;
    }
    checkDropOnBin(item) {
        for (let bin of this.bins) {
            if (item.x > bin.x && item.x < bin.x + bin.width && item.y > bin.y && item.y < bin.y + bin.height) {
                this.handleCorrectDrop(item, bin);
                return;
            }
        }
        this.animateItemReturn(item);
    }
    handleCorrectDrop(item, bin) {
        if (item.category === bin.type) {
            this.soundManager.playTone(659.25, 0.15);
            this.particles.createExplosion(item.x, item.y, '#10b981');
            item.placed = true;
            bin.items.push(item);
            if (this.onItemCorrect) this.onItemCorrect(item, bin);
        } else {
            this.soundManager.playTone(349.23, 0.2);
            this.particles.createExplosion(item.x, item.y, '#ef4444');
            this.animateItemReturn(item);
            if (this.onItemWrong) this.onItemWrong(item, bin);
        }
    }
    animateItemReturn(item) {
        const originalX = item.originalX, originalY = item.originalY;
        const startX = item.x, startY = item.y;
        let step = 0;
        const interval = setInterval(() => {
            step++;
            const progress = step / 10;
            item.x = startX + (originalX - startX) * progress;
            item.y = startY + (originalY - startY) * progress;
            if (step >= 10) clearInterval(interval);
        }, 30);
    }
    drawBackground() {
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        if (this.background.type === 'park') {
            gradient.addColorStop(0, '#87CEEB');
            gradient.addColorStop(1, '#90EE90');
        } else if (this.background.type === 'beach') {
            gradient.addColorStop(0, '#87CEEB');
            gradient.addColorStop(1, '#FFD700');
        } else {
            gradient.addColorStop(0, '#87CEEB');
            gradient.addColorStop(1, '#228B22');
        }
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.background.elements.forEach(el => this.drawBackgroundElement(el));
    }
    drawBackgroundElement(element) {
        const ctx = this.ctx;
        if (element.type === 'tree') {
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(element.x - 15, element.y + element.size * 0.5, 30, element.size * 0.5);
            ctx.fillStyle = '#228B22';
            ctx.beginPath();
            ctx.arc(element.x, element.y, element.size, 0, Math.PI * 2);
            ctx.fill();
        } else if (element.type === 'palm') {
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(element.x - 10, element.y + 40, 20, 80);
        }
    }
    drawItems() {
        this.scatteredItems.forEach(item => {
            if (!item.placed) this.drawItem(item);
        });
    }
    drawItem(item) {
        const ctx = this.ctx, x = item.x, y = item.y;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.ellipse(x, y + 35, 25, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        const emoji = { 'plastic-bottle': '🧴', 'cardboard-box': '📦', 'paper': '📄', 'glass-bottle': '🍾', 'aluminum-can': '🥫', 'banana-peel': '🍌', 'apple-core': '🍎', 'food-scraps': '🍖', 'orange-peel': '🍊', 'tissue': '🧻', 'dirty-napkin': '🧾' }[item.type] || '📦';
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (item.isDragging) {
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(x - 20, y - 20, 40, 40);
        }
        ctx.globalAlpha = 1;
        ctx.fillText(emoji, x, y);
    }
    drawBins() {
        this.bins.forEach(bin => {
            const ctx = this.ctx;
            ctx.fillStyle = bin.color;
            ctx.fillRect(bin.x, bin.y, bin.width, bin.height);
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 3;
            ctx.strokeRect(bin.x, bin.y, bin.width, bin.height);
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillStyle = bin.type === 'recyclable' ? '#333' : '#FFF';
            ctx.fillText(bin.label, bin.x + bin.width / 2, bin.y + 10);
        });
    }
    drawUI() {
        const ctx = this.ctx;
        const totalCollected = this.bins.reduce((sum, bin) => sum + bin.items.length, 0);
        const totalItems = this.scatteredItems.length;
        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = '#000';
        ctx.textAlign = 'left';
        ctx.fillText(`Recolectados: ${totalCollected}/${totalItems}`, 20, 30);
        const progress = totalCollected / totalItems;
        ctx.fillStyle = '#ddd';
        ctx.fillRect(20, 55, 200, 15);
        ctx.fillStyle = '#10b981';
        ctx.fillRect(20, 55, 200 * progress, 15);
    }
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawBackground();
        this.particles.update();
        this.particles.draw(this.ctx);
        this.drawItems();
        this.drawBins();
        this.drawUI();
        requestAnimationFrame(() => this.animate());
    }
    getProgress() {
        const totalCollected = this.bins.reduce((sum, bin) => sum + bin.items.length, 0);
        const totalItems = this.scatteredItems.length;
        return { collected: totalCollected, total: totalItems, percentage: (totalCollected / totalItems) * 100, isComplete: totalCollected === totalItems };
    }
}

export { InteractiveEnvironment, SoundManager, ParticleSystem };