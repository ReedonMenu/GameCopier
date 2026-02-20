const copyBtn = document.getElementById('copyBtn');
const gameFileInput = document.getElementById('gameFile');
const statusBox = document.getElementById('status');

function nowStamp() {
  return new Date().toLocaleTimeString();
}

copyBtn.addEventListener('click', () => {
  const file = gameFileInput.value.trim();

  copyBtn.classList.remove('clicked');
  void copyBtn.offsetWidth;
  copyBtn.classList.add('clicked');

  if (!file) {
    statusBox.textContent = `[${nowStamp()}] Enter a local .rbxl or .rbxlx file path first.`;
    return;
  }

  const isValid = file.endsWith('.rbxl') || file.endsWith('.rbxlx');
  if (!isValid) {
    statusBox.textContent = `[${nowStamp()}] Unsupported file. Use .rbxl or .rbxlx.`;
    return;
  }

  statusBox.textContent = `[${nowStamp()}] Prepared local copy command for ${file} -> ./backups`;
});
