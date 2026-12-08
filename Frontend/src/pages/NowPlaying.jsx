import { useNavigate } from 'react-router-dom'
import { IoIosMusicalNotes } from 'react-icons/io'
import { usePlayer } from '../context/PlayerContext'

export default function NowPlaying() {
    const { currentSong, isPlaying, togglePlay } = usePlayer()
    const navigate = useNavigate()
    const artist = currentSong?.album?.artist?.name || 'Artista'

    if (!currentSong) {
        return <section className="flex h-full flex-col items-center justify-center text-center"><IoIosMusicalNotes className="text-5xl text-muted" /><p className="mt-4 text-muted">Nenhuma música está tocando</p><button onClick={() => navigate('/home')} className="mt-5 rounded-full bg-white px-5 py-2 font-bold text-black">Explorar músicas</button></section>
    }

    return (
        <section className="fundo-kokushibo anim-fade flex min-h-full flex-col items-center justify-center px-6 py-10 text-center">
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.3em] text-white/50">Tocando agora</p>
            <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pausar música' : 'Continuar música'} className={`relative aspect-square w-[min(68vw,380px)] cursor-pointer rounded-full p-3 shadow-[0_25px_90px_rgba(0,0,0,0.65)] transition hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${isPlaying ? 'vinyl-spin' : ''}`} style={{ background: 'repeating-radial-gradient(circle, #17131d 0px, #17131d 3px, #24202b 4px, #111 7px)' }}>
                <div className="absolute inset-[13%] overflow-hidden rounded-full border border-white/10 shadow-inner">
                    {currentSong.album?.cover ? <img src={currentSong.album.cover} alt={`Capa de ${currentSong.title}`} className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-900 to-red-900"><IoIosMusicalNotes className="text-6xl" /></div>}
                </div>
                <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#17131d] bg-white/70" />
            </button>
            <div className="mt-9 max-w-full">
                <h1 className="truncate text-2xl font-black sm:text-3xl">{currentSong.title}</h1>
                <p className="mt-2 text-muted">{artist}</p>
            </div>
        </section>
    )
}
