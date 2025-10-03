import React, { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { signInWithGoogle, logout } from "./auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { FaYoutube, FaFacebook, FaInstagram } from "react-icons/fa";
import "./YouTubePlayer.css";

const YouTubePlayer = () => {
  const [user, setUser] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [urlInput, setUrlInput] = useState("");
  const [playingClass, setPlayingClass] = useState("");

  // Auth listener
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (u) {
        setUser(u);
        const userRef = doc(db, "users", u.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setPlaylist(
            data.playlist.length
              ? data.playlist
              : [{ videoId: "qpG4tGAHzZQ", title: "Default Video" }]
          );
        }
      } else {
        setUser(null);
        setPlaylist([{ videoId: "qpG4tGAHzZQ", title: "Default Video" }]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Ad1 Script
  useEffect(() => {
    if (!document.getElementById("ad-script-1")) {
      const script = document.createElement("script");
      script.id = "ad-script-1";
      script.type = "text/javascript";
      script.async = true;
      script.src =
        "//pl27764553.revenuecpmgate.com/0e/81/3c/0e813c6607f71b4ba016c52a057ec558.js";
      document.getElementById("ad-container-1").appendChild(script);
    }
  }, []);

  // Ad3 Script
  useEffect(() => {
    if (!document.getElementById("ad-script-3")) {
      const script = document.createElement("script");
      script.id = "ad-script-3";
      script.type = "text/javascript";
      script.async = true;
      script.src =
        "//pl27658904.revenuecpmgate.com/9f/b7/fe/9fb7fe5687a572791e9814584d163513.js";
      document.getElementById("ad-container-3").appendChild(script);
    }
  }, []);

  // Fullscreen orientation (mobile only)
  useEffect(() => {
    const iframe = document.querySelector("iframe");
    if (!iframe) return;

    const handleFullscreen = () => {
      if (window.innerWidth <= 768) {
        if (
          document.fullscreenElement ||
          document.webkitFullscreenElement ||
          document.mozFullScreenElement ||
          document.msFullscreenElement
        ) {
          if (window.screen.orientation && window.screen.orientation.lock) {
            window.screen.orientation.lock("landscape").catch(() => {});
          }
        } else {
          if (window.screen.orientation && window.screen.orientation.unlock) {
            window.screen.orientation.unlock();
          }
        }
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreen);
    document.addEventListener("webkitfullscreenchange", handleFullscreen);
    document.addEventListener("mozfullscreenchange", handleFullscreen);
    document.addEventListener("MSFullscreenChange", handleFullscreen);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
      document.removeEventListener("webkitfullscreenchange", handleFullscreen);
      document.removeEventListener("mozfullscreenchange", handleFullscreen);
      document.removeEventListener("MSFullscreenChange", handleFullscreen);
    };
  }, []);

  const handleAddVideo = async () => {
    const regex = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&?/]+)/;
    const match = urlInput.match(regex);
    if (match) {
      const vidId = match[1];
      const newVideo = { videoId: vidId, title: "Custom Video" };
      const newPlaylist = [...playlist, newVideo];
      setPlaylist(newPlaylist);
      setCurrentIndex(newPlaylist.length - 1);
      setUrlInput("");

      if (user) {
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { playlist: newPlaylist });
      }
      triggerPulse();
    } else {
      alert("Invalid YouTube URL");
    }
  };

  const triggerPulse = () => {
    setPlayingClass("playing");
    setTimeout(() => setPlayingClass(""), 1500);
  };

  return (
    <div className="player-container">
      {/* PurePlay Logo */}
      <div className="logo-container">
        <a href="https://first-app-c9fc0.web.app/" className="logo-link">
          PurePlay
        </a>
      </div>

      {/* Social Links */}
      <div className="social-links">
        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon youtube"
        >
          <FaYoutube />
        </a>
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon facebook"
        >
          <FaFacebook />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon instagram"
        >
          <FaInstagram />
        </a>
      </div>

      {/* Ad Free Tag */}
      <div
        className="adfree-tag"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontWeight: "bold",
          fontSize: "16px",
          margin: "10px auto",
          justifyContent: "center",
          animation: "blink 1.5s infinite",
          color: "orange",
        }}
      >
        <FaYoutube /> Ad Free
      </div>

      {/* ✅ Fixed Download Link */}
      <div
        className="download-link-container"
        style={{ textAlign: "center", margin: "15px 0" }}
      >
        <a
          href="https://drive.google.com/uc?export=download&id=1z2atiOJhqI3vn4YqmZO8FKywRfPVHlXc"
          target="_blank"
          rel="noopener noreferrer"
          className="download-btn"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "#ff0000",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          ⬇ Download PurePlay
        </a>
      </div>

      {/* Auth Buttons */}
      {user ? (
        <div>
          <p>Welcome, {user.displayName}</p>
          <button className="auth-btn logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <button className="auth-btn login-btn" onClick={signInWithGoogle}>
          Login with Google
        </button>
      )}

      {/* URL Input */}
      <div className="url-input">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Paste YouTube link here..."
        />
        <button onClick={handleAddVideo}>Play</button>
      </div>

      {/* Ads Section */}
      <div style={{ marginTop: "30px" }}>
        <div id="ad-container-1"></div>
        <div style={{ margin: "20px 0", textAlign: "center" }}>
          <a
            href="https://www.revenuecpmgate.com/hjagmi6m?key=1b69749d6e10d95818921dfcd65ace6c"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "10px 20px",
              backgroundColor: "#ff0000",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            🔗 Visit Partner Site
          </a>
        </div>
        <div id="ad-container-3"></div>
      </div>

      {/* Video Player */}
      <div className={`video-wrapper ${playingClass}`}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${
            playlist[currentIndex]?.videoId
          }?rel=0&autoplay=1`}
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="YouTube Player"
        ></iframe>
      </div>
    </div>
  );
};

export default YouTubePlayer;
