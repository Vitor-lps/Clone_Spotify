import { useEffect, useState } from "react";
import {toast} from 'react-toastify'
import api from '../services/api'

export default function CriarPlaylist({onClose, onCreated}) {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)
    const [songs, setSongs] = useState([])
    const [selectedSongs, setSelectedSongs] = useState([])

    useEffect(() => {
        api.get('/songs').then((res) => setSongs(res.data.data || [])).catch(() => {})
    }, [])

    async function handleSubmit(evento) {
        evento.preventDefault();
        const nome = name.trim()
        if (!nome) {
            toast.error('Informe um nome para a playlist')
            return
        }

        setLoading(true)
        try {
            const resposta = await api.post('/playlists', {
                name: nome,
                description: description.trim(),
            });

            const novaPlaylist = resposta.data.data
            if (novaPlaylist?.id && selectedSongs.length) {
                await Promise.all(selectedSongs.map((songId) =>
                    api.post(`/playlists/${novaPlaylist.id}/songs`, { song_id: songId })
                ))
            }
            toast.success('Playlist criada')

            if (onCreated && novaPlaylist) {
                onCreated(novaPlaylist)
            }

            onClose()
        } catch (erro) {
            const mensagem = erro.response?.data?.message || 'Não foi possível criar a playlist. Tente novamente.'
            toast.error(mensagem)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop:-blur-sm">
            <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-white/10 bg-surface p-8">
                <h2 className="text-2xl font-black">Nova Playlist</h2>
                <p className="mt-1 text-sm text-muted">Crie sua coleção de músicas</p>

                <label htmlFor="name" className="mt-6 block text-sm text-muted">Nome</label>
                <input type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-xl bg-white/5 px-4 py-3 outline-none ring-accent focus:ring-2"
                placeholder="Minha Playlist"
                required />

                <label htmlFor="desc" className="mt-4 block text-sm text-muted">Descrição</label>
                 <textarea id="desc"
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
                 className="mt-2 w-full rounded-xl bg-white/5 px-4 py-3 outline-none ring-accent focus:ring-2" placeholder="O que tem nessa playlist?"
                 rows={3}/>

                 <fieldset className="mt-4">
                    <legend className="text-sm text-muted">Adicionar músicas</legend>
                    <div className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-xl bg-white/5 p-2">
                        {songs.map((song) => (
                            <label key={song.id} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-white/5">
                                <input type="checkbox" checked={selectedSongs.includes(song.id)} onChange={() => setSelectedSongs((current) => current.includes(song.id) ? current.filter((id) => id !== song.id) : [...current, song.id])} />
                                <span className="truncate">{song.title}</span>
                            </label>
                        ))}
                        {!songs.length && <p className="px-2 py-1 text-xs text-muted">Nenhuma música disponível.</p>}
                    </div>
                 </fieldset>

                 <div className="mt-6 flex gap-3">
                    <button type="button"
                    onClick={onClose}
                    className="flex-1 rounded-full border border-white/15 py-3 font-bold text-muted transition hover:text-cream">Cancelar</button>

                    <button type="submit"
                    disabled={loading}
                    className="btn-blood flex-1 rounded-full py-3 font-bold text-cream">
                        {loading ? 'Criando...' : 'Criar'}
                    </button>
                    </div>                
            </form>
        </div>
    );
}
