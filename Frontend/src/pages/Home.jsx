import { useEffect, useState } from "react";
import {toast} from 'react-toastify'
import api from '../services/api'
import SongCard from '../components/SongCard'
import PlaylistCard from '../components/PlaylistCard'
import CriarPlaylist from "../components/CriarPlaylist";
import Skeleton from  '../components/Skeleton'
import EmptyState from '../components/EstadoVazio'
import Carrossel from "../components/Carrossel";
import DeezerSongCard from "../components/DeezerSongCard";
import { useSearchParams } from "react-router-dom";

export default function Home({ onCreated }) {
    const [songs, setSongs] = useState([])
    const [playlists, setPlaylists] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const [showCriar, setShowCriar] = useState(false)
    const [deezerSongs, setDeezerSongs] = useState([])
    const [buscaDeezer, setBuscaDeezer] = useState('')
    const [buscandoDeezer, setBuscandoDeezer] = useState(false)
    const [categoriasDeezer, setCategoriasDeezer] = useState([])
    const [artistasDeezer, setArtistasDeezer] = useState([])
    const [searchParams] = useSearchParams();
    const termoBusca = searchParams.get('q');
    const buscandoPlaylists = searchParams.get('tipo') === 'playlists';
    const playlistsFiltradas = playlists.filter((playlist) =>
        playlist.name?.toLowerCase().includes((termoBusca || '').toLowerCase())
    );

    useEffect(() => {
        async function loadData() {
            try {
                const [songsResponse, playlistsResponse] = await Promise.all([
                    api.get('/songs'),
                    api.get('/playlists'),
                ])

                setSongs(songsResponse.data.data)
                setPlaylists(playlistsResponse.data.data)
                setError(false)
            }catch {
                setError(true)
                toast.error('Não foi possível carregar as músicas.')
            } finally {
                setLoading(false)
            }
        }

        loadData()

        api.get('/deezer/categorias')
        .then((res) => setCategoriasDeezer(res.data.data))
        .catch(() => {})

        api.get('/deezer/artistas')
        .then((res) => setArtistasDeezer(res.data.data))
        .catch(() => {})
    }, [])

        useEffect(() => {
    if (!termoBusca) {
        setDeezerSongs([]);
        return;
    }

    setBuscandoDeezer(true);
    api.get('/deezer/search?q=' + encodeURIComponent(termoBusca))
        .then((res) => setDeezerSongs(res.data.data))
        .catch(() => {})
        .finally(() => setBuscandoDeezer(false));
}, [termoBusca]);

    function handlePlaylistCreated(nova) {
        setPlaylists((antigas) => [nova, ...antigas])
        onCreated?.(nova)
    }

    async function buscarDeezer(evento) {
        evento.preventDefault()
        if (!buscaDeezer.trim()) return

        setBuscandoDeezer(true)
        try {
            const resposta = await api.get('/deezer/search?q=' + encodeURIComponent(buscaDeezer))
            setDeezerSongs(resposta.data.data)
        } catch {
            toast.error('Erro ao buscar Deezer')
        } finally {
            setBuscandoDeezer(false)
        }
    }

    const hora = new Date().getHours()
    const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite'
    return (
       <div className="px-8 pb-12">
        <div className="flex items-center justify-between pt-8">
            <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    SpotiClone
                </p>
                <h1 className="mt-2 text-5xl font-black tracking-tight">
                    {saudacao}
                </h1>
            </div>

            <button onClick={() => setShowCriar(true)} className="btn-blood rounded-full px-6 py-3 text-sm font-bold text-cream">
                + Nova Playlist
            </button>
        </div>

        {buscandoPlaylists && (
            <section className="mt-10">
                <h2 className="text-2xl font-black">{termoBusca ? `Playlists para "${termoBusca}"` : 'Suas playlists'}</h2>
                {loading ? <p className="mt-4 text-muted">Carregando playlists...</p> : playlistsFiltradas.length ? (
                    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {playlistsFiltradas.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)}
                    </div>
                ) : <p className="mt-4 text-muted">Nenhuma playlist encontrada.</p>}
            </section>
        )}

        {!buscandoPlaylists && !termoBusca && loading  && (
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item}>
                        <Skeleton className="aspect-square w-full rounded-xl"/>
                        <Skeleton className="mt-2 h-4 w-3/4 rounded"/>
                        <Skeleton className="mt-1 h-3 w-1/2 rounded"/>
                    </div>
                ))}
            </div>
        )}

        {!buscandoPlaylists && !termoBusca && !loading && error && (
            <div className="mt-10">
                <EmptyState title="Servidor fora do ar"
                description="Verifique sua conexão e tente novamente"/>
            </div>
        )}

        {!buscandoPlaylists && !termoBusca && !loading && !error && songs.length === 0 && (
            <div className="mt-10">
                <EmptyState title="Nenhuma música por aqui"
                description="adicione músicas"/>
            </div>
        )}

        {!buscandoPlaylists && !termoBusca && !loading && !error && songs.length > 0 && (
            <>
              <Carrossel titulo="Músicas em alta">
                {songs.map((song) => (
                    <div key={song.id} className="w-44 shrink-0">
                        <SongCard song={song} lista={songs}/>
                    </div>
                ))}
              </Carrossel>
             </>
        )}
             {!buscandoPlaylists && termoBusca && (
    <section className="mt-12">
        <h2 className="text-2xl font-black">
            Resultados para "{termoBusca}"
        </h2>

        {buscandoDeezer && (
            <p className="mt-4 text-muted">Buscando...</p>
        )}

        {deezerSongs.length > 0 && (
            <Carrossel titulo="">
                {deezerSongs.map((song) => (
                    <div key={song.id} className="w-44 shrink-0">
                        <DeezerSongCard song={song} lista={deezerSongs} />
                    </div>
                ))}
            </Carrossel>
        )}

        {!buscandoDeezer && deezerSongs.length === 0 && (
            <p className="mt-4 text-muted">Nenhuma música encontrada.</p>
        )}
    </section>
)}

{!buscandoPlaylists && !termoBusca && categoriasDeezer.map((categoria) => (
    <Carrossel key={categoria.titulo} titulo={categoria.titulo}>
        {categoria.musicas.map((song) => (
            <div key={song.id} className="w-44 shrink-0">
                <DeezerSongCard song={song} lista={categoria.musicas} />
            </div>
        ))}
    </Carrossel>
))}

{!buscandoPlaylists && !termoBusca && artistasDeezer.length > 0 && (
    <section className="mt-12">
        <h2 className="text-2xl font-black">Artistas populares</h2>

        <div className="mt-5 flex gap-3 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
            {artistasDeezer.map((artista) => (
                <div key={artista.id} className="group w-36 shrink-0 cursor-pointer rounded-2xl p-3 text-center transition hover:bg-white/5">
                    <div className="mx-auto h-28 w-28 overflow-hidden rounded-full bg-gradient-to-br from-purple-900/50 to-red-900/30">
                        {artista.image ? (
                            <img
                                src={artista.image}
                                alt={artista.name}
                                className="h-full w-full object-cover transition group-hover:scale-110"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center">
                                <span className="text-3xl">👤</span>
                            </div>
                        )}
                    </div>
                    <p className="mt-2 truncate text-sm font-bold">{artista.name}</p>
                    <p className="text-xs text-muted">{artista.fans} fãs</p>
                </div>
            ))}
        </div>
    </section>
)}

        {showCriar && (
            <CriarPlaylist onClose={() => setShowCriar(false)} onCreated={handlePlaylistCreated}/>
        )}
       </div>
    );
}
