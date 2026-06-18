import { createContext, useContext, useState } from "react";

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [pontuacao, setPontuacao] = useState(0);
  const [questaoAtual, setQuestaoAtual] = useState(0);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null);

  const value = {
    pontuacao,
    setPontuacao,

    questaoAtual,
    setQuestaoAtual,

    categoriaSelecionada,
    setCategoriaSelecionada,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  return useContext(QuizContext);
}