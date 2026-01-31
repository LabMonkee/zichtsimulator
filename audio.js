/* audio + announcement helpers */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export async function playClick() {
    try {
        const response = await fetch('click.mp3');
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
    } catch (e) {
        // ignore audio errors for assistive tech fallback
    }
}

export function announce(text) {
    const srAnnouncements = document.getElementById('srAnnouncements');
    if (srAnnouncements) {
        srAnnouncements.textContent = '';
        setTimeout(() => srAnnouncements.textContent = text, 50);
    }
}