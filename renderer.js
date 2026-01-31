/* rendering logic moved here. initRenderer accepts a small state accessor to keep this module pure. */

let canvas, ctx, getState;

export function initRenderer({ canvas: canvasEl, getState: stateFn }) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    getState = stateFn;
}

export function renderFromState() {
    const state = getState();
    const originalImage = state.originalImage;
    const currentPreset = state.currentPreset;
    const intensity = state.intensity;
    const blurVal = state.blur;
    const nystagmusVal = state.nystagmus;

    if (!originalImage || !originalImage.complete) return;

    canvas.width = originalImage.width;
    canvas.height = originalImage.height;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // draw base image with blur and optional nystagmus
    ctx.filter = `blur(${blurVal}px)`;

    if (nystagmusVal > 0) {
        const steps = 5;
        ctx.globalAlpha = 1 / steps;
        for (let i = -steps; i <= steps; i++) {
            const offset = (i / steps) * nystagmusVal;
            ctx.drawImage(originalImage, offset, 0);
        }
        ctx.globalAlpha = 1.0;
    } else {
        ctx.drawImage(originalImage, 0, 0);
    }

    ctx.filter = 'none';

    applyEffect(currentPreset, intensity);
}

function applyEffect(preset, intensity) {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    switch (preset) {
        case 'cataract':
            ctx.fillStyle = `rgba(255, 255, 240, ${intensity * 0.6})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'overlay';
            ctx.fillStyle = `rgba(128, 128, 128, ${intensity})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'glaucoma':
            const outerRadius = Math.max(w, h);
            const innerRadius = outerRadius * (1 - intensity);
            const gradG = ctx.createRadialGradient(cx, cy, innerRadius * 0.2, cx, cy, innerRadius);
            gradG.addColorStop(0, 'rgba(0,0,0,0)');
            gradG.addColorStop(0.8, `rgba(0,0,0,${intensity * 0.8})`);
            gradG.addColorStop(1, 'rgba(0,0,0,1)');
            ctx.fillStyle = gradG;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'macular':
            const mRadius = Math.min(w, h) * 0.4 * intensity;
            const gradM = ctx.createRadialGradient(cx, cy, 0, cx, cy, mRadius);
            gradM.addColorStop(0, `rgba(20, 20, 20, ${0.9 * intensity})`);
            gradM.addColorStop(0.7, `rgba(50, 50, 50, ${0.5 * intensity})`);
            gradM.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.filter = `blur(${10 * intensity}px)`;
            ctx.fillStyle = gradM;
            ctx.beginPath();
            ctx.arc(cx, cy, mRadius, 0, Math.PI * 2);
            ctx.fill();
            ctx.filter = 'none';
            break;

        case 'diabetic':
            const spotCount = Math.floor(20 * intensity);
            ctx.fillStyle = `rgba(0, 0, 0, ${0.8 * intensity})`;
            ctx.filter = `blur(${5 * intensity}px)`;
            for (let i = 0; i < spotCount; i++) {
                const x = (Math.sin(i * 123.45) * 0.5 + 0.5) * w;
                const y = (Math.cos(i * 456.78) * 0.5 + 0.5) * h;
                const r = (Math.sin(i) * 0.5 + 1) * (w * 0.05) * intensity;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.filter = 'none';
            break;

        case 'myopia':
            if (intensity > 0) {
                ctx.globalCompositeOperation = 'screen';
                ctx.fillStyle = `rgba(255,255,255,${intensity * 0.2})`;
                ctx.fillRect(0, 0, w, h);
                ctx.globalCompositeOperation = 'source-over';
            }
            break;

        case 'lca':
            const lcaGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.5 * (1 - intensity));
            lcaGrad.addColorStop(0, 'rgba(0,0,0,0)');
            lcaGrad.addColorStop(0.5, `rgba(0,0,0,${intensity * 0.8})`);
            lcaGrad.addColorStop(1, `rgba(0,0,0,${intensity})`);
            ctx.fillStyle = lcaGrad;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = `rgba(0,0,0,${intensity * 0.4})`;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'rp':
            const rpRadius = Math.max(w, h) * (1.1 - intensity);
            const rpGrad = ctx.createRadialGradient(cx, cy, rpRadius * 0.1, cx, cy, rpRadius);
            rpGrad.addColorStop(0, 'rgba(0,0,0,0)');
            rpGrad.addColorStop(0.7, `rgba(0,0,0,${intensity})`);
            rpGrad.addColorStop(1, 'black');
            ctx.fillStyle = rpGrad;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'albinism':
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = `rgba(255, 255, 255, ${intensity * 0.5})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'achromatopsia':
            ctx.globalCompositeOperation = 'saturation';
            ctx.fillStyle = 'black';
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = `rgba(255, 255, 255, ${intensity * 0.4})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'conerod':
            const crGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.3 * intensity);
            crGrad.addColorStop(0, `rgba(50, 50, 50, ${intensity})`);
            crGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = crGrad;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = `rgba(255, 255, 255, ${intensity * 0.3})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'csnb':
            ctx.fillStyle = `rgba(0, 0, 20, ${intensity * 0.7})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'multiply';
            ctx.fillStyle = `rgba(100, 100, 100, ${intensity})`;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'choroideremia':
            const chorRadius = Math.max(w, h) * (1.1 - intensity);
            const chorGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, chorRadius);
            chorGrad.addColorStop(0.2, 'rgba(0,0,0,0)');
            chorGrad.addColorStop(1, 'black');
            ctx.fillStyle = chorGrad;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'stargardt':
            const stGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.25 * intensity);
            stGrad.addColorStop(0, `rgba(40, 40, 40, ${0.9 * intensity})`);
            stGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = stGrad;
            ctx.filter = `blur(${15 * intensity}px)`;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.2 * intensity, 0, Math.PI * 2);
            ctx.fill();
            ctx.filter = 'none';
            break;

        case 'bbs':
            const bbsRadius = Math.max(w, h) * (1.2 - intensity);
            const bbsGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, bbsRadius);
            bbsGrad.addColorStop(0.5, 'rgba(0,0,0,0)');
            bbsGrad.addColorStop(1, 'black');
            ctx.fillStyle = bbsGrad;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'lhon':
            const lhonGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.4 * intensity);
            lhonGrad.addColorStop(0, `rgba(10, 10, 10, ${intensity})`);
            lhonGrad.addColorStop(0.8, `rgba(30, 30, 30, ${intensity * 0.8})`);
            lhonGrad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = lhonGrad;
            ctx.fillRect(0, 0, w, h);
            break;

        case 'agnosia':
            const size = 40;
            for (let i = 0; i < 50 * intensity; i++) {
                const sx = Math.random() * (w - size);
                const sy = Math.random() * (h - size);
                const dx = Math.random() * (w - size);
                const dy = Math.random() * (h - size);
                ctx.drawImage(canvas, sx, sy, size, size, dx, dy, size, size);
            }
            ctx.fillStyle = `rgba(128,128,128,${intensity * 0.2})`;
            ctx.globalCompositeOperation = 'difference';
            ctx.fillRect(0,0,w,h);
            ctx.globalCompositeOperation = 'source-over';
            break;

        case 'hemianopsie':
            ctx.fillStyle = `rgba(0, 0, 0, ${intensity})`;
            ctx.fillRect(0, 0, w / 2, h);
            break;

        case 'neglect':
            const negGrad = ctx.createLinearGradient(0, 0, w, 0);
            negGrad.addColorStop(0, `rgba(0, 0, 0, ${intensity})`);
            negGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = negGrad;
            ctx.fillRect(0, 0, w, h);
            break;
    }
}