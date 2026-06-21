import { useState, useRef, useEffect } from 'react'
import './App.css'

const SONGS = [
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
]

function App() {
  const player = useRef(new Audio(SONGS[0].src))
  const [current, setCurrent] = useState(SONGS[0])
  const [index, setIndex] = useState(0)
  const [songs] = useState(SONGS)
  const [isPlaying, setPlaying] = useState(false)

  const play = (song) => {
    if (song && song.src !== undefined) {
      setCurrent(song)
      player.current.src = song.src
    }

    player.current.play()
    setPlaying(true)
    setIndex(songs.indexOf((song) => song.src === player.current.src))
  }

  const pause = () => {
    player.current.pause()
    setPlaying(false)
  }

  const next = () => {
    let i = index + 1
    if (i > songs.length - 1) {
      i = 0
    }

    const song = songs[i]
    play(song)
    setCurrent(song)
    setIndex(i)
  }

  const prev = () => {
    let i = index - 1
    if (i < 0) {
      i = songs.length - 1
    }

    const song = songs[i]
    play(song)
    setCurrent(song)
    setIndex(i)
  }

  useEffect(() => {
    const audio = player.current
    if (!audio) return

    const onEnded = () => {
      setIndex((prev) => {
        const next = (prev + 1) % SONGS.length
        audio.src = SONGS[next].src
        audio.play()

        return next
      })
    }

    audio.addEventListener('ended', onEnded)

    return () => audio.removeEventListener('ended', onEnded)
  }, [])

  return (
    <div className="app">
      <header>
        <h1>My Music</h1>
      </header>
      <main>
        <section className="player">
          <h2 className="song-title">{`${current.title} - ${current.artist}`}</h2>
          <div className="controls">
            <button className="prev" onClick={() => prev()}>
              Prev
            </button>
            {!isPlaying ? (
              <button className="play" onClick={() => play()}>
                Play
              </button>
            ) : (
              <button className="pause" onClick={() => pause()}>
                Pause
              </button>
            )}
            <button className="next" onClick={() => next()}>
              Next
            </button>
          </div>
        </section>
        <section className="playlist">
          <h3>The Playlist</h3>
          {songs.map((song) => {
            return (
              <button
                key={song.src}
                onClick={() => play(song)}
                className={`${song}.src === ${current}.src ? 'song playing' : 'song'`}
              >{`${song.title} - ${song.artist}`}</button>
            )
          })}
        </section>
      </main>
    </div>
  )
}

export default App
