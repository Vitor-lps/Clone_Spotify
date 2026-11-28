import { useState } from 'react';
import { IoMdSearch } from "react-icons/io";
import { useNavigate } from 'react-router-dom';

export default function TopBar() {
    const [termo, setTermo] = useState('');
    const navigate = useNavigate()

    function handleChange(evento) {
       evento.preventDefault()
       if(!termo.trim()) return
       navigate('/home?q=' + encodeURIComponent(termo))
    }

    return (
        <header className="flex items-center justify-between gap-4 border-b border-white/5 px-8 py-6">
            <form onSubmit={handleChange} className='relative w-72'>
                <input
                    type="search"
                    value={termo}
                    onChange={(e) => setTermo(e.target.value)}
                    placeholder="Buscar músicas, álbuns, artistas..."
                    className="w-full rounded-full bg-white/5 py-2.5 pl-10 pr-4 text-sm outline-none ring-accent transition focus:ring-2"
                />
                <button type='submit' className='absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'><IoMdSearch /></button>
            </form>

            <div className="flex items-center gap-2 rounded-full bg-black/40 py-1 pl-1 pr-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-black">
                    V
                </div>
                <span className="text-sm font-bold">Vitor</span>
            </div>
        </header>
    );
}