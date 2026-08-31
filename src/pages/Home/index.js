import { useEffect , useState } from "react";
import api from "../../service/api";
import {Link} from "react-router-dom";
import './home.css'

function Home () {
    const [filme, setFilme] = useState ([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadFilmes (){
            const response = await api.get("movie/now_playing", {
                params:{
                    api_key:"13cce8383f49247cc94518f594f7369f",
                    language: "pt-BR",
                    page:1,
                }
            })

             // console.log(response.data.results.slice(0, 10));
            setFilme(response.data.results.slice(0, 10))
            setLoading(false);

        }
        
        loadFilmes()

    }, [])


    if(loading){
        return(
            <div className="loading">
                <h2>Carregando Filme...</h2>
            </div>
        )
    }



    return(
        <div className="container">
            <div className="lista-filmes">
                {filme.map((filmes) => {
                    return(
                       <article key={filmes.id}> 
                        <strong> {filmes.title} </strong>
                        <img src={`https://image.tmdb.org/t/p/original/${filmes.poster_path}`} alt={filmes.title}/>
                        <Link to={`/filme/${filmes
                            .id}`}>Acessar</Link>
                       </article> 
                    )
                })}
            </div>
        </div>
    )
}

export default Home;