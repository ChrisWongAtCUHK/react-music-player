import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const current = useRef({})
  const [index] = useState(0)
  const [songs] = useState([
    {
      title: 'Grateful',
      artist: 'Neffex',
      src: './assets/neffex-grateful.mp3',
    },
    {
      title: 'Invincible',
      artist: 'Deaf Kev',
      src: './assets/deaf-kev-invincible.mp3',
    },
  ])

  useEffect(() => {
    current.current = songs[index]
    const player = new Audio(current.current.src)
    player.play()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="app">
      <header>
        <h1>My Music</h1>
      </header>
      <main>
        <section className="player">
          <h2 className="song-title">Test</h2>
        </section>
      </main>
    </div>
  )
}

export default App
