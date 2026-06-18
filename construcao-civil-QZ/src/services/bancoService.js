import banco from "../data/banco.json";

/**
 * Retorna todas as categorias.
 */
export function getCategorias() {
    return banco.categorias;
}

/**
 * Retorna todas as questões ativas.
 */
export function getQuestoes() {
    return banco.quiz.filter((questao) => questao.ativo);
}

/**
 * Retorna questões por categoria.
 */
export function getQuestoesPorCategoria(categoria) {
    return banco.quiz.filter(
        (questao) =>
            questao.categoria === categoria &&
            questao.ativo
    );
}

/**
 * Retorna questões por nível.
 */
export function getQuestoesPorNivel(nivel) {
    return banco.quiz.filter(
        (questao) =>
            questao.nivel === nivel &&
            questao.ativo
    );
}

/**
 * Procura uma questão pelo ID.
 */
export function getQuestaoPorId(id) {
    return banco.quiz.find(
        (questao) => questao.id === id
    );
}