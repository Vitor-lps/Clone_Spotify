import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { formatDuration, formatDate } from "../utils/format";
import { usePlayer } from "../context/PlayerContext";
import Skeleton from "../components/Skeleton";
import EmptyState from "../components/EstadoVazio";

export default function Playlist({ onDeleted }) {
    const {id} = useParams()
    const {playSong, currentSong, isPlaying, togglePlay} = usePlayer()
    const navigate = useNavigate()
    const [playlist, setPlaylist] = useState(null)
    const [loading, setLoading] = useState(true)
    const [availableSongs, setAvailableSongs] = useState([])
    const [addingSong, setAddingSong] = useState(false)

    async function addSong(songId) {
        try {
            await api.post(`/playlists/${id}/songs`, { song_id: songId })
            const response = await api.get(`/playlists/${id}`)
            setPlaylist(response.data.data)
            setAvailableSongs((current) => current.filter((song) => String(song.id) !== String(songId)))
            toast.success('Música adicionada à playlist')
        } catch (error) {
            toast.error(error.response?.data?.message || 'Não foi possível adicionar a música.')
        }
    }

    async function deletePlaylist() {
        if (!window.confirm('Excluir esta playlist?')) return
        try {
            await api.delete(`/playlists/${id}`)
            toast.success('Playlist excluída')
            onDeleted?.(id)
            navigate('/home')
        } catch (error) {
            toast.error(error.response?.data?.message || 'Não foi possível excluir a playlist.')
        }
    }

    useEffect(() => {
        async function loadPlaylist() {
            try {
                const resposta = await api.get('/playlists/' + id)
                setPlaylist(resposta.data.data)
            }catch {
                toast.error('Playlist não encontrada.')
            }finally {
                setLoading(false)
            }
        }
        loadPlaylist()
    }, [id])

    useEffect(() => {
        api.get('/songs').then((res) => setAvailableSongs(res.data.data || [])).catch(() => {})
    }, [])

    if (loading) {
        return (
            <div className="px-6">
                <Skeleton className="h-56 w-full"/>
                <Skeleton className="mt-6 h-4 w-full"/>
                <Skeleton className="mt-3 h-4 w-4/5"/>
            </div>
        );
    }

    if (!playlist) {
        return(
            <div className="px-6">
                <EmptyState title="Playlist vazia" description="Adicione músicas para começar"/>
            </div>
        );
    }
    return (
        <div className="px-6 pb-10">
            <header className="flex flex-col items-start gap-6 sm:flex-row sm:items-end">
                <img src={playlist.cover} alt={playlist.name}  className="h-52 w-52 rounded-2xl object-cover shadow-2xl"/>

                <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">Playlist</p>
                    <h2 className="mt-2 text-5xl font-black tracking-tight">{playlist.name}</h2>
                    <p className="mt-2 text-muted">{playlist.description}</p>
                    <p className="mt-3 font-mono text-sm text-muted">{playlist.songs.length} músicas · criada em {formatDate(playlist.created_at)}</p>
                </div>
                <div className="flex gap-3 sm:ml-auto">
                    <button onClick={() => setAddingSong((value) => !value)} className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink">{addingSong ? 'Fechar músicas' : '+ Adicionar música'}</button>
                    <button onClick={deletePlaylist} className="rounded-full border border-red-500/50 px-5 py-2.5 text-sm font-bold text-red-300 hover:bg-red-500/10">Excluir playlist</button>
                </div>
            </header>

            {addingSong && <section className="mt-6 rounded-2xl bg-white/5 p-4"><h3 className="font-bold">Escolha uma música</h3><div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{availableSongs.filter((song) => !playlist.songs.some((added) => String(added.id) === String(song.id))).map((song) => <button key={song.id} onClick={() => addSong(song.id)} className="truncate rounded-xl bg-black/20 px-4 py-3 text-left text-sm hover:bg-white/10">+ {song.title}</button>)}</div></section>}

            <ol className="mt-10 divide-y divide-white/5">{playlist.songs.map((song, index) => {
                const isCurrent = currentSong && currentSong.id === song.id

                return (
                    <li key={song.id} className="flex items-center gap-4 rounded-xl px-3 py-3 transition hover:bg-white/5">
                        <span className="w-8 font-mono text-sm text-muted">{index + 1}</span>
                        <div className="min-w-0 flex-1">
                            <p className={isCurrent ? 'truncate font-bold text-accent' : 'truncate font-bold'}>{song.title}</p>
                            <p className="truncate text-sm text-muted">{song.album.artist.name}</p>
                        </div>

                        <span className="font-mono text-sm text-muted">{formatDuration(song.duration)}</span>

                        <button onClick={() => (isCurrent ? togglePlay() : playSong(song))} className="rounded-full bg-accent px-4 py-1.5 font-mono text-xs text-ink">{isCurrent && isPlaying ? 'Pausar' : 'Tocar'}</button>
                    </li>
                )
            })}
            </ol>
        </div>
    );
}
