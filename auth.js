// auth.js
import { auth, googleProvider } from "./firebase";
import { 
  signInWithPopup, 
  signInWithRedirect, 
  getRedirectResult, 
  signOut 
} from "firebase/auth";

// ✅ Detect mobile device
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// ✅ Google sign-in (popup on desktop, redirect on mobile)
export const signInWithGoogle = async () => {
  try {
    if (isMobile) {
      await signInWithRedirect(auth, googleProvider);
      const result = await getRedirectResult(auth);
      return result?.user || null;
    } else {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    }
  } catch (error) {
    console.error("Google sign-in error:", error);
    alert(error.message);
    return null;
  }
};

// ✅ Logout
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout error:", error);
    alert(error.message);
  }
};
