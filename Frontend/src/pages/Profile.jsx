import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IoIosMusicalNotes } from 'react-icons/io'
import { IoPersonCircleOutline } from 'react-icons/io5'
import api from '../services/api'
import PlaylistCard from '../components/PlaylistCard'

export default function Profile() {
    const [profile, setProfile] = useState(null)
    const [playlists, setPlaylists] = useState([])

    useEffect(() => {
        api.get('/user')
            .then((response) => setProfile(response.data?.data ?? response.data))
            .catch(() => {})
        api.get('/playlists')
            .then((response) => setPlaylists(response.data?.data ?? []))
            .catch(() => {})
    }, [])

    const name = profile?.name || 'Vitor'
    const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

    return (
        <div className="min-h-full pb-12">
            <section className="relative overflow-hidden bg-gradient-to-br from-[#521b68] via-[#291033] to-[#100817] px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-14">
                <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
                <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:gap-8">
                    <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#8c55a4] to-[#321044] text-5xl font-black text-white shadow-2xl sm:h-48 sm:w-48 sm:text-6xl">
                        {profile?.avatar ? <img src={profile.avatar} alt={name} className="h-full w-full object-cover" /> : initials || <IoPersonCircleOutline />}
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-widest text-white/75">Perfil</p>
                        <h1 className="mt-2 break-words text-5xl font-black tracking-tight text-white sm:text-7xl">{name}</h1>
                        <p className="mt-4 text-sm text-white/75">{playlists.length} {playlists.length === 1 ? 'playlist' : 'playlists'} na biblioteca</p>
                    </div>
                </div>
            </section>

            <div className="px-6 pt-8 sm:px-10">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl text-white shadow-lg shadow-accent/20"><IoIosMusicalNotes /></div>
                    <div>
                        <p className="text-xs uppercase tracking-widest text-muted">Sua biblioteca</p>
                        <p className="font-bold">Continue explorando suas músicas e playlists</p>
                    </div>
                    <Link to="/home" className="ml-auto rounded-full border border-white/15 px-5 py-2 text-sm font-bold transition hover:border-white hover:bg-white/5">Ir para início</Link>
                </div>

                <section className="mt-10">
                    <div className="mb-5 flex items-end justify-between">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-widest text-accent">Feitas para você</p>
                            <h2 className="mt-1 text-2xl font-black">Suas playlists</h2>
                        </div>
                        <span className="text-sm text-muted">{playlists.length} no total</span>
                    </div>
                    {playlists.length ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-10 text-center">
                            <p className="text-lg font-bold">Sua próxima playlist começa aqui</p>
                            <p className="mt-1 text-sm text-muted">Crie uma playlist para reunir as músicas que você curte.</p>
                            <Link to="/home" className="btn-blood mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-bold text-cream">Explorar músicas</Link>
                        </div>
                    )}
                </section>

                <section className="mt-10 rounded-2xl border border-white/5 bg-gradient-to-r from-secondary/10 to-accent/10 p-6 sm:p-8">
                    <p className="font-mono text-xs uppercase tracking-widest text-accent">SpotiClone</p>
                    <h2 className="mt-2 text-2xl font-black">Sua música, do seu jeito.</h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted">Descubra faixas, monte coleções e deixe seu perfil com a sua cara.</p>
                    <Link to="/home" className="mt-5 inline-flex text-sm font-bold text-cream underline decoration-accent underline-offset-4">Voltar para descobrir músicas</Link>
                </section>
            </div>
        </div>
    )
}
