import { useEffect, useState } from 'react';
import { IoMdSearch } from "react-icons/io";
import { useNavigate, Link, useSearchParams } from 'react-router-dom';

export default function TopBar() {
    const [termo, setTermo] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const buscandoPlaylists = searchParams.get('tipo') === 'playlists';

    useEffect(() => {
        setTermo(searchParams.get('q') ?? '');
    }, [searchParams]);

    function handleSubmit(evento) {
        evento.preventDefault();
        const busca = termo.trim();
        if (!busca) return;
        navigate(`/home?${buscandoPlaylists ? 'tipo=playlists&' : ''}q=${encodeURIComponent(busca)}`);
    }

    function handleChange(evento) {
        const novoTermo = evento.target.value;
        setTermo(novoTermo);

        // O botão nativo "x" do input type=search envia um valor vazio.
        // Remover q da URL faz a Home voltar a renderizar o conteúdo padrão.
        if (!novoTermo) {
            navigate(buscandoPlaylists ? '/home?tipo=playlists' : '/home', { replace: true });
        }
    }

    return (
        <header className="flex items-center justify-between gap-4 border-b border-white/5 px-8 py-6">
            <form onSubmit={handleSubmit} role="search" className='relative w-72'>
                <input
                    type="search"
                    value={termo}
                    onChange={handleChange}
                    placeholder={buscandoPlaylists ? 'Buscar playlists...' : 'Buscar músicas, álbuns, artistas...'}
                    aria-label={buscandoPlaylists ? 'Buscar playlists' : 'Buscar músicas, álbuns ou artistas'}
                    className="w-full rounded-full bg-white/5 py-2.5 pl-10 pr-4 text-sm outline-none ring-accent transition focus:ring-2"
                />
                <button type='submit' aria-label="Pesquisar" className='absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'><IoMdSearch /></button>
            </form>

            <Link to="/profile" className="flex items-center gap-2 rounded-full bg-black/40 py-1 pl-1 pr-3 transition hover:bg-white/10" aria-label="Abrir perfil">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-black">
                    V
                </div>
                <span className="text-sm font-bold">Vitor</span>
            </Link>
        </header>
    );
}
