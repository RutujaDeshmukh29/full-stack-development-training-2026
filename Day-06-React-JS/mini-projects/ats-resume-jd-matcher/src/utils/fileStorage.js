/**
 * Client-side binary helpers:
 * 1. Resize/compress profile photos into compact data URLs safe for localStorage.
 * 2. Persist PDF certificates cleanly in IndexedDB (falling back to session memory)
 *    so multi-MB certificate PDFs never overflow localStorage's ~5MB limit.
 */

const DB_NAME = 'skillsight_files_db';
const STORE_NAME = 'certificate_pdfs';
const DB_VERSION = 1;

const memoryPdfStore = new Map();

function openFilesDb() {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveCertificatePdf(pdfId, file) {
  if (!pdfId || !file) return null;

  const buffer = await file.arrayBuffer();
  const record = {
    id: pdfId,
    name: file.name || 'certificate.pdf',
    type: file.type || 'application/pdf',
    size: file.size || buffer.byteLength,
    buffer,
    updatedAt: Date.now(),
  };

  memoryPdfStore.set(pdfId, record);

  const db = await openFilesDb();
  if (!db) return record;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => resolve(record);
    } catch {
      resolve(record);
    }
  });
}

export async function getCertificatePdfUrl(pdfId) {
  if (!pdfId) return null;

  const fromMemory = memoryPdfStore.get(pdfId);
  if (fromMemory?.buffer) {
    const blob = new Blob([fromMemory.buffer], { type: fromMemory.type || 'application/pdf' });
    return {
      url: URL.createObjectURL(blob),
      name: fromMemory.name,
      size: fromMemory.size,
    };
  }

  const db = await openFilesDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(pdfId);
      req.onsuccess = () => {
        const record = req.result;
        if (!record?.buffer) {
          resolve(null);
          return;
        }
        memoryPdfStore.set(pdfId, record);
        const blob = new Blob([record.buffer], { type: record.type || 'application/pdf' });
        resolve({
          url: URL.createObjectURL(blob),
          name: record.name,
          size: record.size,
        });
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function deleteCertificatePdf(pdfId) {
  if (!pdfId) return;
  memoryPdfStore.delete(pdfId);

  const db = await openFilesDb();
  if (!db) return;

  await new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(pdfId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function compressProfileImage(file, maxDimension = 360) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read the selected image file.'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(rawUrl);
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        } catch {
          resolve(rawUrl);
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}
