/* Entry point: wires UI to modules */
import { conditionData } from './data.js';
import { playClick, announce } from './audio.js';
import { initRenderer, renderFromState } from './renderer.js';

const canvas = document.getElementById('mainCanvas');
const imageInput = document.getElementById('imageInput');
const downloadBtn = document.getElementById('downloadBtn');
const intensitySlider = document.getElementById('intensity');
const blurSlider = document.getElementById('blur');
const nystagmusSlider = document.getElementById('nystagmus');
const presetButtons = document.querySelectorAll('.preset-btn');
const toggleInfoBtn = document.getElementById('toggleInfo');
const infoSection = document.getElementById('infoContent');
const infoTitle = document.getElementById('infoTitle');
const infoPractical = document.getElementById('infoPractical');
const infoCourse = document.getElementById('infoCourse');
const infoTips = document.getElementById('infoTips');
const infoPC = document.getElementById('infoPC');
const infoPhone = document.getElementById('infoPhone');
const srAnnouncements = document.getElementById('srAnnouncements');

let originalImage = new Image();
let currentPreset = 'none';

initRenderer({ canvas, getState: () => ({ originalImage, currentPreset, intensity: parseInt(intensitySlider.value)/100, blur: parseInt(blurSlider.value), nystagmus: parseInt(nystagmusSlider.value) }) });

window.addEventListener('load', () => {
    originalImage.src = 'placeholder.png';
    originalImage.alt = 'Voorbeeldfoto van een woonkamer';
    originalImage.onload = () => {
        renderFromState();
        announce('Simulator geladen. Selecteer een aandoening of upload een foto.');
    };
});

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            originalImage = new Image();
            originalImage.onload = () => {
                renderFromState();
                announce(`Foto geladen: ${file.name}`);
            };
            originalImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        playClick();
        presetButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        currentPreset = btn.dataset.preset;
        updateDefaultSliders(currentPreset);
        updateInfo(currentPreset);
        renderFromState();
        announce(`Aandoening geselecteerd: ${conditionData[currentPreset]?.title || currentPreset}`);
    });
});

toggleInfoBtn.addEventListener('click', () => {
    const hiddenNow = infoSection.classList.toggle('hidden');
    toggleInfoBtn.textContent = hiddenNow ? 'Toon Uitleg & Tips' : 'Verberg Uitleg & Tips';
    toggleInfoBtn.setAttribute('aria-expanded', String(!hiddenNow));
    announce(hiddenNow ? 'Uitleg verborgen' : 'Uitleg zichtbaar');
});

function updateInfo(preset) {
    const data = conditionData[preset] || conditionData.none;
    infoTitle.textContent = data.title;
    infoPractical.textContent = data.practical;
    infoCourse.textContent = data.course;

    const tipsText = data.tips || '';

    // Extract PC and Smartphone sections if present
    const pcMatch = tipsText.match(/PC:\s*([\s\S]*?)(?=(Smartphone:|$))/i);
    const phoneMatch = tipsText.match(/Smartphone:\s*([\s\S]*?)$/i);

    const pcText = pcMatch && pcMatch[1] ? pcMatch[1].trim() : '-';
    const phoneText = phoneMatch && phoneMatch[1] ? phoneMatch[1].trim() : '-';

    // Remove PC:... and Smartphone:... from the general tips so they are not duplicated
    let tipsMain = tipsText
        .replace(/PC:\s*[\s\S]*?(?=(Smartphone:|$))/i, '')
        .replace(/Smartphone:\s*[\s\S]*$/i, '')
        .trim();

    if (!tipsMain) tipsMain = '-';

    infoTips.textContent = tipsMain;
    infoPC.textContent = pcText;
    infoPhone.textContent = phoneText;

    announce(`${data.title}. ${data.practical}`);
}

intensitySlider.addEventListener('input', () => {
    intensitySlider.setAttribute('aria-valuenow', intensitySlider.value);
    renderFromState();
});
blurSlider.addEventListener('input', () => {
    blurSlider.setAttribute('aria-valuenow', blurSlider.value);
    renderFromState();
});
nystagmusSlider.addEventListener('input', () => {
    nystagmusSlider.setAttribute('aria-valuenow', nystagmusSlider.value);
    renderFromState();
});

function updateDefaultSliders(preset) {
    switch (preset) {
        case 'cataract':
            intensitySlider.value = 60;
            blurSlider.value = 15;
            break;
        case 'glaucoma':
            intensitySlider.value = 70;
            blurSlider.value = 5;
            break;
        case 'macular':
            intensitySlider.value = 50;
            blurSlider.value = 10;
            break;
        case 'diabetic':
            intensitySlider.value = 40;
            blurSlider.value = 5;
            break;
        case 'myopia':
            intensitySlider.value = 0;
            blurSlider.value = 25;
            break;
        case 'lca':
            intensitySlider.value = 80;
            blurSlider.value = 30;
            break;
        case 'rp':
            intensitySlider.value = 85;
            blurSlider.value = 5;
            break;
        case 'albinism':
            intensitySlider.value = 60;
            blurSlider.value = 10;
            break;
        case 'achromatopsia':
            intensitySlider.value = 70;
            blurSlider.value = 15;
            break;
        case 'conerod':
            intensitySlider.value = 65;
            blurSlider.value = 15;
            break;
        case 'csnb':
            intensitySlider.value = 50;
            blurSlider.value = 5;
            break;
        case 'choroideremia':
            intensitySlider.value = 80;
            blurSlider.value = 5;
            break;
        case 'stargardt':
            intensitySlider.value = 60;
            blurSlider.value = 10;
            break;
        case 'bbs':
            intensitySlider.value = 75;
            blurSlider.value = 10;
            break;
        case 'lhon':
            intensitySlider.value = 90;
            blurSlider.value = 15;
            break;
        case 'agnosia':
            intensitySlider.value = 60;
            blurSlider.value = 5;
            break;
        case 'hemianopsie':
        case 'neglect':
            intensitySlider.value = 100;
            blurSlider.value = 0;
            break;
        default:
            intensitySlider.value = 0;
            blurSlider.value = 0;
    }
}

downloadBtn.addEventListener('click', () => {
    playClick();
    const canvasEl = document.getElementById('mainCanvas');
    const link = document.createElement('a');
    link.download = `oogaandoening-simulatie-${currentPreset}.png`;
    link.href = canvasEl.toDataURL('image/png');
    link.click();
    announce(`Download gestart voor ${currentPreset}`);
});