// src/App.jsx
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        {/* Bagian Icon Gerak-Gerak */}
        <div className="icon-container">
          <div className="floating-icon">🚀</div>
          <div className="floating-icon">⚛️</div>
          <div className="floating-icon">💻</div>
        </div>

        {/* Judul Keren */}
        <h1>Ya? Windy in here!</h1>
        <p>Anak ilkom yang gabisa ngoding</p>

        {/* Kartu Interaktif */}
        <div className="card">
          <p>Selamat datang</p>
          <p>Klik tombol di bawah untuk melihat seberapa mantap gweh!</p>
          <br />
          <button onClick={() => setCount((count) => count + 1)}>
            Pencet aja {count}🔥
          </button>
        </div>

        {/* Footer sesuai request */}
        <div className="footer">
          Copyright &copy; 2025 so_ourcandy.s
        </div>
      </div>
    </>
  )
}

export default App