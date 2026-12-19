// Einstiegspunkt für das gebündelte Firebase-SDK (vendor/firebase.js).
// Neu bauen mit: npm install && npm run build:firebase
export { initializeApp } from 'firebase/app';
export {
  getAuth, onAuthStateChanged, connectAuthEmulator, signOut,
  createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail
} from 'firebase/auth';
export {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache,
  collection, doc, getDoc, setDoc, deleteDoc, onSnapshot, writeBatch, serverTimestamp, Timestamp,
  connectFirestoreEmulator, terminate, clearIndexedDbPersistence, waitForPendingWrites
} from 'firebase/firestore';
