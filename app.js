const leadForm = document.getElementById('leadForm');
const successBox = document.getElementById('successBox');
const mapFile = document.getElementById('mapFile');
const previewRow = document.getElementById('previewRow');
const mapPreview = document.getElementById('mapPreview');
const demoPlanBtn = document.getElementById('demoPlanBtn');

mapFile?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    mapPreview.src = evt.target.result;
    previewRow.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

leadForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(leadForm).entries());
  localStorage.setItem('huntadvisor-demo-intake', JSON.stringify(data));
  successBox.classList.remove('hidden');
  successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

demoPlanBtn?.addEventListener('click', () => {
  alert('This live version is the website shell only. Next step is wiring Anthropic + PDF generation on the backend.');
});
