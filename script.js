// Get DOM elements
const newFileBtn = document.getElementById('newFileBtn');
const uploadFileInput = document.getElementById('uploadFile');
const downloadBtn = document.getElementById('downloadBtn');
const textEditor = document.getElementById('textEditor');
const fileNameDisplay = document.getElementById('fileName');
const darkModeToggle = document.getElementById('darkModeToggle');

// Current file name (for download)
let currentFileName = 'untitled.txt';

// Theme Management
function initTheme() {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Apply saved theme or default to light mode
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    } else {
        document.body.classList.remove('dark-mode');
        darkModeToggle.checked = false;
    }
}

function toggleDarkMode() {
    const isDarkMode = darkModeToggle.checked;
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Initialize
function init() {
    // Initialize theme
    initTheme();
    
    // Dark mode toggle
    darkModeToggle.addEventListener('change', toggleDarkMode);
    
    // Keyboard accessibility for toggle
    darkModeToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            darkModeToggle.checked = !darkModeToggle.checked;
            toggleDarkMode();
        }
    });

    // New File button
    newFileBtn.addEventListener('click', createNewFile);

    // Upload file input
    uploadFileInput.addEventListener('change', handleFileUpload);

    // Download button
    downloadBtn.addEventListener('click', downloadFile);
}

// Create a new file
function createNewFile() {
    textEditor.value = '';
    currentFileName = 'untitled.txt';
    fileNameDisplay.textContent = 'New file (untitled.txt)';
    textEditor.focus();
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    
    if (!file) {
        return;
    }

    // Check if it's a text file
    if (!file.name.toLowerCase().endsWith('.txt')) {
        alert('Please upload a .txt file');
        uploadFileInput.value = '';
        return;
    }

    // Update file name
    currentFileName = file.name;
    fileNameDisplay.textContent = `Editing: ${file.name}`;

    // Read file content
    const reader = new FileReader();
    
    reader.onload = function(e) {
        textEditor.value = e.target.result;
        textEditor.focus();
    };

    reader.onerror = function() {
        alert('Error reading file. Please try again.');
        uploadFileInput.value = '';
    };

    reader.readAsText(file);
}

// Download file
function downloadFile() {
    const content = textEditor.value;
    
    if (!content.trim() && currentFileName === 'untitled.txt') {
        const confirmDownload = confirm('The editor is empty. Do you want to download an empty file?');
        if (!confirmDownload) {
            return;
        }
    }

    // Create a Blob with the text content
    const blob = new Blob([content], { type: 'text/plain' });
    
    // Create a temporary URL for the blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary anchor element for download
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFileName;
    document.body.appendChild(a);
    
    // Trigger download
    a.click();
    
    // Clean up
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Initialize the application
init();
