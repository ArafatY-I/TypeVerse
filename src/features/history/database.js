// The only file that talks to IndexedDB. A Firebase backend could offer the same three methods.
const NAME = 'typeverse';
const VERSION = 1; // raise this and add a step below when the structure changes

function open() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(NAME, VERSION);
    request.onupgradeneeded = (event) => {
      if (event.oldVersion < 1) {
        const store = request.result.createObjectStore('sessions', { keyPath: 'id' });
        store.createIndex('completedAt', 'completedAt');
        store.createIndex('mode', 'mode');
      }
    };
    request.onsuccess = () => {
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('Close other TypeVerse tabs and reload.'));
  });
}

// Run one operation and resolve only when the transaction has really committed
async function run(mode, operation) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('sessions', mode);
      const request = operation(transaction.objectStore('sessions'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error ?? request.error);
    });
  } finally {
    db.close();
  }
}

export const indexedDbBackend = {
  add: (record) => run('readwrite', (store) => store.add(record)), // add() refuses duplicate ids
  getAll: () => run('readonly', (store) => store.getAll()),
  clear: () => run('readwrite', (store) => store.clear()),
};
