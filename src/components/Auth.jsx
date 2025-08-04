// src/components/Auth.jsx
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

export default function Auth() {
  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, provider);
      alert("Signed in!");
    } catch (err) {
      console.error("Error signing in:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={handleSignIn}>Sign in with Google</button>
    </div>
  );
}
