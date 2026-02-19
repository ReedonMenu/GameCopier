const statusBox = document.getElementById('status');
const apiKeyInput = document.getElementById('apiKey');
const sourceInput = document.getElementById('source');
const outDirInput = document.getElementById('outDir');
const generateKeyBtn = document.getElementById('generateKey');
const copyBtn = document.getElementById('copyGame');

function log(message) {
  const stamp = new Date().toLocaleTimeString();
  statusBox.textContent = `[${stamp}] ${message}`;
}

function makeApiKey() {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const randomPart = Array.from(crypto.getRandomValues(new Uint8Array(36)))
    .map(n => alphabet[n % alphabet.length])
    .join('');
  return `GC-${randomPart}`;
}

function spawnRipple(button, event) {
  const circle = document.createElement('span');
  circle.className = 'ripple';
  const rect = button.getBoundingClientRect();
  circle.style.left = `${event.clientX - rect.left}px`;
  circle.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(circle);
  circle.addEventListener('animationend', () => circle.remove());
}

generateKeyBtn.addEventListener('click', event => {
  spawnRipple(generateKeyBtn, event);
  const key = makeApiKey();
  apiKeyInput.value = key;
  apiKeyInput.select();
  log('Generated a new API key. Copy and use it with the Python CLI.');
});

copyBtn.addEventListener('click', async event => {
  spawnRipple(copyBtn, event);

  if (!apiKeyInput.value.trim()) {
    log('Please generate or paste an API key first.');
    return;
  }

  if (!sourceInput.value.trim()) {
    log('Please provide a source .rbxl or .rbxlx path.');
    return;
  }

  copyBtn.classList.add('success');
  copyBtn.querySelector('.btn-text').textContent = 'Backup Queued';
  log(`Prepared backup command for ${sourceInput.value} → ${outDirInput.value || './backups'}`);

  await new Promise(resolve => setTimeout(resolve, 1150));

  copyBtn.classList.remove('success');
  copyBtn.querySelector('.btn-text').textContent = 'Create Backup';
});

(function animateStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  const stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function init() {
    stars.length = 0;
    const count = Math.floor((window.innerWidth * window.innerHeight) / 10000);
    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6,
        v: 0.08 + Math.random() * 0.28,
        a: 0.3 + Math.random() * 0.7,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
      star.y += star.v;
      if (star.y > canvas.height) {
        star.y = -2;
        star.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(180,210,255,${star.a})`;
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  init();
  draw();

  window.addEventListener('resize', () => {
    resize();
    init();
  });
})();
