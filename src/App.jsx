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
  const [isPlaying, setPlaying] = useState(false)

  const play = (song) => {
    if (song && song.src !== undefined) {
      current.current = song
      player.current.src = song.src
    }

    player.current.play()
    setPlaying(true)
  }

  const pause = () => {
    player.current.pause()
    setPlaying(false)
  }

  useEffect(() => {
    current.current = songs[index]
    const currentPlayer = player.current
    currentPlayer.src = current.current.src

    return () => {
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
          <div className="controls">
            <button className="prev">Prev</button>
            {!isPlaying ? (
              <button className="play" onClick={() => play()}>
                Play
              </button>
            ) : (
              <button className="pause" onClick={() => pause()}>
                Pause
              </button>
            )}
            <button className="next">Next</button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
