const uploadZone = document.getElementById('upload-zone');
const imageUpload = document.getElementById('image-upload');
const loader = document.getElementById('loader');
const resultsZone = document.getElementById('results-zone');
const canvas = document.getElementById('output-canvas');
const ctx = canvas.getContext('2d');
const detectionsList = document.getElementById('detections-list');
const resetBtn = document.getElementById('reset-btn');
const statusPill = document.getElementById('status-pill');
const detectionCount = document.getElementById('detection-count');
const imageName = document.getElementById('image-name');

// Theme button
const toggleBtn = document.getElementById('theme-toggle');

// Replace with your FastAPI backend URL
const API_URL = 'http://localhost:8000/api/predict';

// ================= DRAG & DROP =================
uploadZone.addEventListener('click', () => imageUpload.click());

uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFile(e.dataTransfer.files[0]);
    }
});

imageUpload.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

resetBtn.addEventListener('click', () => {
    resultsZone.style.display = 'none';
    uploadZone.style.display = 'flex';
    detectionsList.innerHTML = '';
    imageUpload.value = '';
    if (statusPill) statusPill.textContent = 'Ready for upload';
    if (detectionCount) detectionCount.textContent = '0 results';
    if (imageName) imageName.textContent = 'Uploaded image';
});

// ================= HANDLE FILE =================
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file (JPG, PNG, etc.)');
        return;
    }

    uploadZone.style.display = 'none';
    resultsZone.style.display = 'none';
    loader.style.display = 'grid';
    if (statusPill) statusPill.textContent = 'Analyzing image';
    if (imageName) imageName.textContent = file.name;

    const formData = new FormData();
    formData.append('file', file);

    fetch(API_URL, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Server returned status ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                drawResults(img, data.predictions);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error communicating with backend: ' + error.message);
        loader.style.display = 'none';
        uploadZone.style.display = 'flex';
        if (statusPill) statusPill.textContent = 'Upload failed';
    });
}

// ================= DRAW RESULTS =================
function drawResults(img, predictions) {
    loader.style.display = 'none';
    resultsZone.style.display = 'flex';
    if (statusPill) statusPill.textContent = 'Results ready';

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    detectionsList.innerHTML = '';

    // Get dynamic theme color
    const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim();

    if (predictions && predictions.length > 0) {
        if (detectionCount) {
            detectionCount.textContent = `${predictions.length} ${predictions.length === 1 ? 'result' : 'results'}`;
        }
        predictions.forEach(pred => {
            const box = pred.box;
            const x = box.x_min;
            const y = box.y_min;
            const width = box.x_max - box.x_min;
            const height = box.y_max - box.y_min;

            // Draw box
            ctx.beginPath();
            ctx.rect(x, y, width, height);
            ctx.lineWidth = Math.max(2, img.width / 500);
            ctx.strokeStyle = accent;
            ctx.stroke();

            // Label
            const labelText = `${pred.class} ${(pred.confidence * 100).toFixed(1)}%`;
            const fontSize = Math.max(14, img.width / 40);

            ctx.font = `${fontSize}px Manrope, sans-serif`;
            const textWidth = ctx.measureText(labelText).width;
            const labelY = Math.max(0, y - fontSize - 10);

            // Background
            ctx.fillStyle = accent;
            ctx.fillRect(x, labelY, textWidth + 12, fontSize + 8);

            // Text
            ctx.fillStyle = '#ffffff';
            ctx.fillText(labelText, x + 6, labelY + fontSize);

            // Sidebar
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="det-class">${pred.class}</span>
                <span class="det-conf">${(pred.confidence * 100).toFixed(1)}%</span>
            `;
            detectionsList.appendChild(li);
        });
    } else {
        if (detectionCount) detectionCount.textContent = '0 results';
        const li = document.createElement('li');
        li.innerHTML = `<span class="det-class" style="color: var(--text-muted);">No objects detected</span>`;
        detectionsList.appendChild(li);
    }
}

// ================= THEME TOGGLE =================

// Load saved theme
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (toggleBtn) toggleBtn.textContent = 'Light';
} else {
    if (toggleBtn) toggleBtn.textContent = 'Dark';
}

// Toggle click
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');

        if (currentTheme === 'light') {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem('theme', 'dark');
            toggleBtn.textContent = 'Dark';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            toggleBtn.textContent = 'Light';
        }
    });
}
