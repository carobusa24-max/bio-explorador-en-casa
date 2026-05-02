const app = {
    storyIndex: 0, 
    growth: 0, 
    sorted: 0, 
    drawing: false, 
    color: '#4caf50',
    
    stories: [
        { i: "☀️", t: "¡Llegó el sol!", p: "El sol le dio un abrazo tibio y la semilla estiró una patica verde..." },
        { i: "💧", t: "La lluvia bailarina", p: "La lluvia cayó 'ploc, ploc' y le dio de beber. ¡Qué felicidad!" },
        { i: "🌳", t: "El Gran Secreto", p: "La semilla descubrió que con amor, agua y sol, puede tocar el cielo." }
    ],

    // Navegación SPA
    go(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
        if(id === 'scr-arte') setTimeout(() => this.initCanvas(), 100);
    },

    // Lógica de Literatura
    nextStory() {
        if(this.storyIndex < this.stories.length) {
            const s = this.stories[this.storyIndex];
            document.getElementById('story-icon').innerText = s.i;
            document.getElementById('story-title').innerText = s.t;
            document.getElementById('story-text').innerText = s.p;
            this.storyIndex++;
            this.speak(s.t);
        } else {
            this.go('scr-juego');
        }
    },

    // Drag & Drop Mecánica de Juego
    onDrag(e) { 
        e.dataTransfer.setData("text", e.target.id); 
    },

    onDrop(e) {
        e.preventDefault();
        this.growth += 25;
        const h = 130 - this.growth;
        const stem = document.getElementById('stem');
        
        // Simulación de crecimiento en SVG
        stem.setAttribute('d', `M50 130 Q${50 + (Math.random()*10)} ${130 - this.growth/2} 50 ${h}`);
        
        if(this.growth >= 75) {
            document.getElementById('flower').setAttribute('opacity', '1');
            document.getElementById('btn-next-explora').style.display = 'inline-block';
        }
        this.speak("¡Mira cómo crece!");
    },

    // Clasificación (Exploración del Medio)
    sortLeaf(e, targetType) {
        e.preventDefault();
        const id = e.dataTransfer.getData("text");
        const el = document.getElementById(id);
        if(el.dataset.type === targetType) {
            el.style.display = 'none';
            this.sorted++;
            if(this.sorted >= 3) document.getElementById('btn-next-arte').style.display = 'inline-block';
            this.speak("¡Excelente clasificación!");
        } else {
            this.speak("¡Prueba en el otro lado!");
        }
    },

    // Sistema de Arte (Canvas)
    initCanvas() {
        const canvas = document.getElementById('draw-zone');
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.clientX || (e.touches && e.touches[0].clientX);
            const clientY = e.clientY || (e.touches && e.touches[0].clientY);
            return { x: clientX - rect.left, y: clientY - rect.top };
        };

        const start = (e) => { 
            this.drawing = true; 
            ctx.beginPath(); 
            const p = getPos(e); 
            ctx.moveTo(p.x, p.y); 
        };

        const move = (e) => { 
            if(!this.drawing) return; 
            const p = getPos(e); 
            ctx.lineTo(p.x, p.y); 
            ctx.strokeStyle = this.color; 
            ctx.lineWidth = 8; 
            ctx.lineCap = 'round'; 
            ctx.stroke(); 
        };

        canvas.addEventListener('mousedown', start);
        canvas.addEventListener('mousemove', move);
        canvas.addEventListener('touchstart', (e) => { e.preventDefault(); start(e); });
        canvas.addEventListener('touchmove', (e) => { e.preventDefault(); move(e); });
        window.addEventListener('mouseup', () => this.drawing = false);
        window.addEventListener('touchend', () => this.drawing = false);
    },

    setTool(c) { this.color = c; },
    
    clearCanvas() {
        const c = document.getElementById('draw-zone');
        c.getContext('2d').clearRect(0,0,c.width, c.height);
    },

    // Feedback de Voz
    speak(t) {
        const m = new SpeechSynthesisUtterance(t);
        m.lang = 'es-ES';
        window.speechSynthesis.speak(m);
    }
};