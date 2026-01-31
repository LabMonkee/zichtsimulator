/*
  app.js has been refactored into modules:
    - main.js
    - data.js
    - audio.js
    - renderer.js

  The implementation previously in this file has been moved.
  Tombstones for removed functions / blocks are kept below to make removal explicit.
*/

// removed const canvas = document.getElementById('mainCanvas'); {}
// removed const ctx = canvas.getContext('2d'); {}
// removed const imageInput = document.getElementById('imageInput'); {}
// removed const downloadBtn = document.getElementById('downloadBtn'); {}
// removed const intensitySlider = document.getElementById('intensity'); {}
// removed const blurSlider = document.getElementById('blur'); {}
// removed const nystagmusSlider = document.getElementById('nystagmus'); {}
// removed const presetButtons = document.querySelectorAll('.preset-btn'); {}
// removed const infoSection = document.getElementById('infoContent'); {}
// removed const toggleInfoBtn = document.getElementById('toggleInfo'); {}
// removed const infoTitle = document.getElementById('infoTitle'); {}
// removed const infoPractical = document.getElementById('infoPractical'); {}
// removed const infoCourse = document.getElementById('infoCourse'); {}
// removed const infoTips = document.getElementById('infoTips'); {}
// removed const srAnnouncements = document.getElementById('srAnnouncements'); {}
// removed let originalImage = new Image(); {}
// removed let currentPreset = 'none'; {}
// removed conditionData object {} 
// removed audio context and helpers {} 
// removed initialization and event wiring {} 
// removed render/applyEffect/download logic {}