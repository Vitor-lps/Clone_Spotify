import {useNavigate} from 'react-router-dom'
import { IoMdClose } from 'react-icons/io';
import { IoIosMusicalNotes } from "react-icons/io";

export default function ModalCadastro({song, onClose}) {
    const navigate = useNavigate()

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/70' onClick={onClose}>
            <div className='flex max-w-2xl gap-8 rounded-2xl bg-[#242424] p-10' onClick={(e) => e.stopPropagation()}>
                <div className='hidden h-72 w-72 shrink-0 overflow-hidden rounded-xl sm:block'>
                    {song?.album?.cover ? (
                        <img src={song.album.cover} alt={song.title} className='h-full w-full object-cover' />
                    ) : (
                        <div className='flex h-full items-center justify-center bg-gradient-to-br from-purple-900/50 to-red-300/30'>
                            <span className='text-6xl'><IoIosMusicalNotes /></span>
                        </div>
                    )}
                </div>

                <div className='flex flex-col items-center justify-center text-accent'>
                    <h2 className='text-3xl font-black leading-tight text-white'>
                        Começa a ouvir com uma conta SpotiClone gratuita
                    </h2>

                    <button onClick={() => navigate('/register')} className='mt-8 rounded-full bg-purple-700 px-10 py-4 text-sm font-bold text-black transition hover:scale-105 '>
                        Registra-se gratuitamente                   
                    </button>

                    <p className='mt-8 text-sm text-white/70'>
                    Já tem conta? {' '}
                    <button onClick={() => navigate('/login')} className='font-bold text-white underline hover:text-accent'>
                        Iniciar sessão
                    </button>
                    </p>

                    <button onClick={onClose} className='mt-6 text-sm font-bold text-white/50 transition hover:text-white'>
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    )
}