import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const current = useRef({})
  const player = useRef(new Audio())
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
    const currentPlayer = player.current
    currentPlayer.src = current.current.src
    currentPlayer.play()
    console.log('🟢 useEffect Setup Triggered') // Track setup

    return () => {
      console.log('🔴 useEffect Cleanup Triggered') // Track cleanup
      currentPlayer.pause()
      currentPlayer.src = ''
    }
  }, [songs, index])

  return (
    <div className="app">
      <header>
        <h1>My Music</h1>
      </header>
      <main>
        <section className="player">
          <h2 className="song-title">{`${songs[index].title} - ${songs[index].artist}`}</h2>
        </section>
      </main>
    </div>
  )
}

export default App
