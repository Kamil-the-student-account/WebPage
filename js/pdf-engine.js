'use strict';


const PdfEngine = (() => {
    const FILE_MAP = {
        'zbior-calek-powierzchniowe': 'zadania/Zbiór_całek_powierzchniowe.pdf',
        'zbior-calek-podstawienie': 'zadania/Zbiór_całek_podstawienie.pdf',
        'zbior-calek-krzywa': 'zadania/Zbiór_całek_krzywa.pdf',
        'zbior-calek-granice': 'zadania/Zbiór_całek_granice.pdf',
        'matura-funkcje-optymalizacja': 'zadania/Wielomiany___zbiór_zadań.pdf',
        'fizyka-mechanika-bryla': 'zadania/Bryła_sztywna.pdf'
    };

    function resolveUrl(relativePath) {
        const cleanPath = String(relativePath || '').replace(/^\.?\//, '');
        const encodedPath = cleanPath
            .split('/')
            .map((segment) => encodeURIComponent(segment))
            .join('/');

        // js/pdf-engine.js leży w katalogu /js/, więc katalog główny z folderem /zadania/ to ../
        const scriptEl = document.querySelector('script[src*="pdf-engine.js"]');
        if (scriptEl && scriptEl.src) {
            return new URL('../' + encodedPath, scriptEl.src).href;
        }

        const baseDoc = window.location.href.split('#')[0];
        return new URL(encodedPath, baseDoc).href;
    }

    function triggerFileDownload(relativePath) {
        const fileUrl = resolveUrl(relativePath);
        const fileName = relativePath.split('/').pop() || 'zbior_zadan.pdf';

        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (typeof showToast === 'function') {
            showToast('Pobieranie pliku PDF', fileName);
        }
    }

    function download(setIdOrPath) {
        if (!setIdOrPath) return;

        if (setIdOrPath.endsWith('.pdf')) {
            triggerFileDownload(setIdOrPath);
            return;
        }

        if (typeof DataStore !== 'undefined' && Array.isArray(DataStore.problemSets)) {
            const found = DataStore.problemSets.find((item) => item.id === setIdOrPath);
            if (found) {
                const path = found.downloadPath || `zadania/${found.fileName}`;
                triggerFileDownload(path);
                return;
            }
        }

        if (FILE_MAP[setIdOrPath]) {
            triggerFileDownload(FILE_MAP[setIdOrPath]);
        }
    }

    function openPreview(setId) {
        if (typeof DataStore === 'undefined') return;
        const set = DataStore.problemSets.find((item) => item.id === setId);
        const modal = document.getElementById('latex-modal');
        if (!set || !modal) return;

        PdfEngine.currentModalSetId = set.id;

        const titleEl = document.getElementById('modal-title');
        const subEl = document.getElementById('modal-meta');
        const probEl = document.getElementById('modal-problem-content');
        const hintBox = document.getElementById('modal-hint-box');
        const hintEl = document.getElementById('modal-hint-content');

        if (titleEl) titleEl.textContent = set.title;
        if (subEl) subEl.innerHTML = `<span>${set.categoryLabel}</span> • <span>${set.fileName}</span>`;
        if (probEl) probEl.innerHTML = set.previewProblem || '';
        if (hintEl) hintEl.innerHTML = set.previewHint || '';
        if (hintBox) hintBox.classList.add('hidden');
        const hintButton = document.getElementById('modal-hint-btn');
        if (hintButton) hintButton.disabled = !set.previewHint;
        I18n.apply(modal);

        modal.classList.remove('hidden');
        modal.classList.add('flex');

        if (typeof renderMathIn === 'function') {
            renderMathIn(modal);
        }
    }

    function closePreview() {
        const modal = document.getElementById('latex-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    return {
        currentModalSetId: null,
        resolveUrl,
        download,
        openPreview,
        closePreview
    };
})();

window.PdfEngine = PdfEngine;