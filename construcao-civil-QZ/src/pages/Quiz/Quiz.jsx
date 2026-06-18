import "../../styles/quiz.css";

export default function Quiz() {
    return (

        <main className="quiz">

            <header className="quiz-header">

                <h1>Construção Civil Quiz</h1>

                <p>
                    Responda corretamente às perguntas.
                </p>

            </header>

            <section className="quiz-card">

                <span className="categoria">
                    Categoria
                </span>

                <h2 className="pergunta">
                    A pergunta aparecerá aqui.
                </h2>

                <div className="alternativas">

                    <button>Alternativa A</button>

                    <button>Alternativa B</button>

                    <button>Alternativa C</button>

                    <button>Alternativa D</button>

                </div>

            </section>

        </main>

    );
}