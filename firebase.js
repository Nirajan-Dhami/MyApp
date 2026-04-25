import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCzzG9qE_70CoiqDAlppAlT_ph-uppUSHw",
  authDomain: "buy-sell-b4c8e.firebaseapp.com",
  projectId: "buy-sell-b4c8e",
  storageBucket: "buy-sell-b4c8e.firebasestorage.app",
  messagingSenderId: "468372226989",
  appId: "1:468372226989:web:99298f82acb124ba889724",
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
