import { initializeApp } from 'firebase/app';
import {
    createUserWithEmailAndPassword,
    deleteUser as firebaseDeleteUser,
    updateProfile as firebaseUpdateProfile,
    getAuth,
    signInWithEmailAndPassword,
} from 'firebase/auth';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    getFirestore,
    query,
    where,
} from 'firebase/firestore';

// Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
const db = getFirestore(app);
export {
    db,
    collection,
    getDocs,
    addDoc,
    query,
    where,
    doc,
    deleteDoc,
    getDoc,
};

// Auth
export const auth = getAuth(app);

export const register = (email: string, username: string, password: string) => {
    return createUserWithEmailAndPassword(auth, email, password).then(
        (response) =>
            firebaseUpdateProfile(response.user, { displayName: username }),
    );
};

export const login = (email: string, password: string) =>
    signInWithEmailAndPassword(auth, email, password);

export const logout = () => auth.signOut();

export const updateProfile = (username: string) => {
    if (!auth.currentUser) {
        return;
    }

    return firebaseUpdateProfile(auth.currentUser, { displayName: username });
};

export const deleteUser = () => {
    if (!auth.currentUser) {
        return;
    }

    return firebaseDeleteUser(auth.currentUser);
};
