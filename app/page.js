'use client'; // Wajib ada karena kita pakai interaksi (onClick)

import { useState } from 'react';

export default function Home() {
  const [likes, setLikes] = useState(0);

  return (
    <main style={styles.container}>
      {/* Animasi Background Gradient */}
      <div style={styles.overlay}></div>

      {/* Konten Utama */}
      <div style={styles.content}>
        <div style={styles.badge}>Next.js App Router</div>
        
        <h1 style={styles.title}>
          Hello, <span style={styles.highlight}>Rizky Wahyudi</span>
        </h1>
        
        <p style={styles.subtitle}>
          Future Fullstack Developer • © 2025
        </p>

        {/* Kartu Interaktif */}
        <div style={styles.card}>
          <p>Ini adalah halaman Next.js pertamaku.</p>
          <p>Strukturnya beda dengan Vite, tapi lebih powerful!</p>
          
          <button 
            onClick={() => setLikes(likes + 1)}
            style={styles.button}
          >
            🔥 Kasih Api: {likes}
          </button>
        </div>
      </div>
    </main>
  );
}

// Styling CSS-in-JS (Biar gampang satu file aja)
const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    fontFamily: 'sans-serif',
  },
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'linear-gradient(45deg, #0f0c29, #302b63, #24243e)',
    zIndex: -1,
  },
  content: {
    textAlign: 'center',
    zIndex: 1,
    padding: '20px',
  },
  badge: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    letterSpacing: '2px',
    marginBottom: '20px',
    display: 'inline-block',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  title: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    lineHeight: 1.2,
  },
  highlight: {
    background: '-webkit-linear-gradient(45deg, #00f260, #0575E6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#aaa',
    marginBottom: '40px',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    maxWidth: '400px',
    margin: '0 auto',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
  },
  button: {
    marginTop: '20px',
    background: 'linear-gradient(90deg, #00f260, #0575E6)',
    border: 'none',
    padding: '12px 24px',
    color: 'white',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'transform 0.2s',
  }
};