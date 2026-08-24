// Definición de formatos disponibles
const formats = [
    { id: 'pdf', name: 'PDF', type: 'Portable Document Format', color: '#e74c3c', glowColor: 'rgba(231, 76, 60, 0.4)' },
    { id: 'word', name: 'Word', type: 'Microsoft Word', color: '#2b579a', glowColor: 'rgba(43, 87, 154, 0.4)' },
    { id: 'excel', name: 'Excel', type: 'Microsoft Excel', color: '#217346', glowColor: 'rgba(33, 115, 70, 0.4)' },
    { id: 'powerpoint', name: 'PowerPoint', type: 'Microsoft PowerPoint', color: '#d24726', glowColor: 'rgba(210, 71, 38, 0.4)' },
    { id: 'jpg', name: 'JPG', type: 'Imagen JPEG', color: '#f39c12', glowColor: 'rgba(243, 156, 18, 0.4)' },
    { id: 'png', name: 'PNG', type: 'Imagen PNG', color: '#34495e', glowColor: 'rgba(52, 73, 94, 0.4)' },
    { id: 'txt', name: 'TXT', type: 'Texto plano', color: '#95a5a6', glowColor: 'rgba(149, 165, 166, 0.4)' },
    { id: 'rtf', name: 'RTF', type: 'Rich Text Format', color: '#9b59b6', glowColor: 'rgba(155, 89, 182, 0.4)' }
];

// Estado de la aplicación
let currentStep = 1;
let sourceFormat = null;
let targetFormat = null;
let selectedFile = null;
let convertedFile = null;

// Elementos del DOM
const steps = {
    1: document.getElementById('step1'),
    2: document.getElementById('step2'),
    3: document.getElementById('step3'),
    4: document.getElementById('step4'),
    5: document.getElementById('step5')
};

const sourceFormatsGrid = document.getElementById('sourceFormats');
const targetFormatsGrid = document.getElementById('targetFormats');
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const fileInfo = document.getElementById('fileInfo');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const conversionInfo = document.getElementById('conversionInfo');
const downloadBtn = document.getElementById('downloadBtn');
const backToStep1Btn = document.getElementById('backToStep1');
const backToStep2Btn = document.getElementById('backToStep2');
const convertAgainBtn = document.getElementById('convertAgainBtn');

// Funciones de iconos SVG
function getFormatIcon(formatId) {
    const icons = {
        pdf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="12" y1="18" x2="12" y2="12"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
              </svg>`,
        word: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>`,
        excel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="8" y1="13" x2="16" y2="13"></line>
                <line x1="8" y1="17" x2="16" y2="17"></line>
                <line x1="8" y1="9" x2="10" y2="9"></line>
              </svg>`,
        powerpoint: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <path d="M8 13l4 4 4-4"></path>
              </svg>`,
        jpg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>`,
        png: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>`,
        txt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>`,
        rtf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="8" y1="13" x2="16" y2="13"></line>
                <line x1="8" y1="17" x2="16" y2="17"></line>
              </svg>`
    };
    return icons[formatId] || icons.txt;
}

// Crear tarjetas de formato
function createFormatCards(container, filterFormat = null) {
    container.innerHTML = '';
    
    const formatsToShow = filterFormat 
        ? formats.filter(f => f.id !== filterFormat.id)
        : formats;
    
    formatsToShow.forEach(format => {
        const card = document.createElement('div');
        card.className = 'format-card';
        card.setAttribute('data-format', format.id);
        
        card.innerHTML = `
            <div class="check-mark">✓</div>
            <div class="format-icon">
                ${getFormatIcon(format.id)}
            </div>
            <div class="format-name">${format.name}</div>
            <div class="format-type">${format.type}</div>
        `;
        
        card.addEventListener('click', () => selectFormat(format.id, container));
        container.appendChild(card);
    });
}

// Seleccionar formato
function selectFormat(formatId, container) {
    // Quitar selección anterior
    container.querySelectorAll('.format-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Seleccionar nueva tarjeta
    const selectedCard = container.querySelector(`[data-format="${formatId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Guardar selección y avanzar
    setTimeout(() => {
        if (container === sourceFormatsGrid) {
            sourceFormat = formats.find(f => f.id === formatId);
            currentStep = 2;
            showStep(currentStep);
            createFormatCards(targetFormatsGrid, sourceFormat);
        } else if (container === targetFormatsGrid) {
            targetFormat = formats.find(f => f.id === formatId);
            currentStep = 3;
            showStep(currentStep);
        }
    }, 300);
}

// Mostrar paso específico
function showStep(stepNumber) {
    Object.values(steps).forEach(step => step.classList.remove('active'));
    steps[stepNumber].classList.add('active');
}

// Manejar subida de archivo
function handleFileUpload(file) {
    if (!file) return;
    
    // Validar tipo de archivo
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const expectedExtensions = getExpectedExtensions(sourceFormat.id);
    
    if (expectedExtensions.includes(fileExtension)) {
        selectedFile = file;
        fileInfo.textContent = `Archivo seleccionado: ${file.name} (${formatFileSize(file.size)})`;
        startConversion();
    } else {
        alert(`El archivo debe ser de tipo: ${expectedExtensions.join(', ')}`);
    }
}

// Obtener extensiones esperadas
function getExpectedExtensions(formatId) {
    const extensionMap = {
        pdf: ['pdf'],
        word: ['doc', 'docx'],
        excel: ['xls', 'xlsx', 'csv'],
        powerpoint: ['ppt', 'pptx'],
        jpg: ['jpg', 'jpeg'],
        png: ['png'],
        txt: ['txt'],
        rtf: ['rtf']
    };
    return extensionMap[formatId] || [];
}

// Formatear tamaño de archivo
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Simular conversión
function startConversion() {
    currentStep = 4;
    showStep(currentStep);
    
    conversionInfo.textContent = `Convirtiendo de ${sourceFormat.name} a ${targetFormat.name}...`;
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                // Simular archivo convertido
                const newFileName = selectedFile.name.replace(/\.[^.]+$/, '') + '.' + targetFormat.id;
                convertedFile = {
                    name: newFileName,
                    size: selectedFile.size * (0.8 + Math.random() * 0.4),
                    url: URL.createObjectURL(selectedFile) // En producción, aquí iría la URL real
                };
                
                currentStep = 5;
                showStep(currentStep);
            }, 500);
        }
        
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.floor(progress) + '%';
    }, 200);
}

// Descargar archivo
function downloadConvertedFile() {
    if (convertedFile && convertedFile.url) {
        const link = document.createElement('a');
        link.href = convertedFile.url;
        link.download = convertedFile.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Resetear aplicación
function resetApplication() {
    currentStep = 1;
    sourceFormat = null;
    targetFormat = null;
    selectedFile = null;
    convertedFile = null;
    
    createFormatCards(sourceFormatsGrid);
    targetFormatsGrid.innerHTML = '';
    fileInput.value = '';
    fileInfo.textContent = '';
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
    
    showStep(1);
}

// Event Listeners
browseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    handleFileUpload(e.target.files[0]);
});

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileUpload(files[0]);
    }
});

// Click para subir
uploadArea.addEventListener('click', (e) => {
    if (e.target !== browseBtn) {
        fileInput.click();
    }
});

backToStep1Btn.addEventListener('click', () => {
    currentStep = 1;
    showStep(currentStep);
});

backToStep2Btn.addEventListener('click', () => {
    currentStep = 2;
    showStep(currentStep);
});

downloadBtn.addEventListener('click', downloadConvertedFile);

convertAgainBtn.addEventListener('click', resetApplication);

// Inicializar
createFormatCards(sourceFormatsGrid);

// Añadir efecto de partículas dinámicas
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: float-particle ${duration}s ease-in-out ${delay}s infinite;
        `;
        
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
}

// Añadir keyframes para partículas
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float-particle {
        0%, 100% {
            transform: translate(0, 0);
            opacity: 0.3;
        }
        25% {
            transform: translate(-10px, -20px);
            opacity: 0.8;
        }
        50% {
            transform: translate(10px, -40px);
            opacity: 0.5;
        }
        75% {
            transform: translate(-5px, -10px);
            opacity: 0.7;
        }
    }
`;
document.head.appendChild(particleStyle);

// Inicializar partículas
createParticles();