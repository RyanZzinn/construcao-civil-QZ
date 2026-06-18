import "../../styles/home.css";
import { Link } from "react-router-dom";
import { useQuiz } from "../../context/QuizContext";

export default function Home() {

     const { pontuacao } = useQuiz();
       
  return (
    <main className="home">

      <header>

        <h1>Construção Civil Quiz</h1>

        <p>
          Aprenda sobre materiais, ferramentas,
          equipamentos, máquinas e EPIs.
        </p>

        <p>Pontuação atual: {pontuacao}</p>

      </header>

      <section>

        <Link to="/quiz">
          <button>Iniciar Quiz</button>
        </Link>

        <Link to="/banco-dados">
          <button>Banco de Dados</button>
        </Link>

        <Link to="/estatisticas">
          <button>Estatísticas</button>
        </Link>

        <Link to="/configuracoes">
          <button>Configurações</button>
        </Link>

      </section>

    </main>
  );
}