import {useEffect, useState} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import api from '../../service/api';
import '../Filme/filmes-info.css'
import { toast} from 'react-toastify'

function Filme() {
    const { id } = useParams();
    const navigate = useNavigate();


    const [filme, setFilme] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadFilmes() {
            try {
                const response = await api.get(`/movie/${id}`, {
                    params: {
                        api_key: "13cce8383f49247cc94518f594f7369f",
                        language: "pt-BR",
                    }
                });

                setFilme(response.data);
                setLoading(false);
            } catch (error) {
                console.log("Filme não encontrado");
                navigate ("/" , {replace: true});
                return;
            }
        }

        loadFilmes();
    }, [navigate, id]);

    function salvarFilme(){
        const minhaLista = localStorage.getItem("@primeflix");

        let filmesSalvos = JSON.parse(minhaLista) || [];

        const hasFilme = filmesSalvos.some((filmeSalvo) => filmeSalvo.id === filme.id);

        if (hasFilme) {
            toast.warn("Esse filme ja esta na sua lista")
            return;
        }

        filmesSalvos.push(filme);
        localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos))
        toast.success("Filme salvo com sucesso")
    }

    if (loading) {
        return (
            <div>
                <h1>Carregando...</h1>
            </div>
        );
    }

    return(
        <div className='filme-info'>
            <h1>{filme.title}</h1>
            <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title}/>
            <h3>Sinopse</h3>
            <span>{filme.overview}</span>

            <strong>Avaliação: {filme.vote_average}/10 </strong>

            <div className='area-buttons'>
                <button onClick={salvarFilme}>Salvar</button>
                <button>
                    <a target="_blank" rel='external'  href={`https://www.youtube.com/results?search_query=${filme.title} Trailer`}>
                        Trailer
                    </a>
                </button>
            </div>

        </div>
    );
};

export default Filme;