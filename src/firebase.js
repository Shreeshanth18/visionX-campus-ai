import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyD4B51tWaOvJ8iyrPzZaV-Irm_D6gAir1c",
  authDomain: "visionx-campus-ai.firebaseapp.com",
  projectId: "visionx-campus-ai",
  storageBucket: "visionx-campus-ai.firebasestorage.app",
  messagingSenderId: "110816014113",
  appId: "1:110816014113:web:f5c3f5d0caf7a34d44d860"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)