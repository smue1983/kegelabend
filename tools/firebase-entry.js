// Einstiegspunkt für das gebündelte Firebase-SDK (vendor/firebase.js).
// Neu bauen mit: npm install && npm run build:firebase
export { initializeApp } from 'firebase/app';
export { getAuth, signInAnonymously, onAuthStateChanged, connectAuthEmulator } from 'firebase/auth';
export {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache,
  collection, doc, setDoc, deleteDoc, onSnapshot, writeBatch, connectFirestoreEmulator
} from 'firebase/firestore';
