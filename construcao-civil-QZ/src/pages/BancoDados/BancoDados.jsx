import { getCategorias, getQuestoes } from "../../services/bancoService";

export default function BancoDados() {

    const categorias = getCategorias();
    const questoes = getQuestoes();

    return (
        <div>

            <h1>Banco de Dados</h1>

            <h2>Categorias</h2>

            <pre>
                {JSON.stringify(categorias, null, 2)}
            </pre>

            <h2>Perguntas</h2>

            <pre>
                {JSON.stringify(questoes, null, 2)}
            </pre>

        </div>
    );

}