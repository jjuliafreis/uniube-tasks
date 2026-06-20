import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

const CHAVE = "minhas-tarefas-julia";

export interface Tarefa {
  id: number;
  titulo: string;
  feita: boolean;
}

export type Filtro = "todas" | "pendentes" | "feitas";

interface ContextoTarefas {
  tarefas: Tarefa[];
  filtro: Filtro;
  criar: (titulo: string) => void;
  alternar: (id: number) => void;
  renomear: (id: number, titulo: string) => void;
  excluir: (id: number) => void;
  trocarFiltro: (filtro: Filtro) => void;
}

const Contexto = createContext<ContextoTarefas | undefined>(undefined);

function lerArmazenamento(): Tarefa[] {
  try {
    const dados = localStorage.getItem(CHAVE);
    return dados ? (JSON.parse(dados) as Tarefa[]) : [];
  } catch {
    return [];
  }
}

export function TarefasProvider({ children }: { children: ReactNode }) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(lerArmazenamento);
  const [filtro, setFiltro] = useState<Filtro>("todas");

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(tarefas));
  }, [tarefas]);

  const criar = (titulo: string) => {
    const limpo = titulo.trim();
    if (limpo === "") return;
    setTarefas((atual) => [
      ...atual,
      { id: Date.now(), titulo: limpo, feita: false },
    ]);
  };

  const alternar = (id: number) => {
    setTarefas((atual) =>
      atual.map((item) =>
        item.id === id ? { ...item, feita: !item.feita } : item
      )
    );
  };

  const renomear = (id: number, titulo: string) => {
    const limpo = titulo.trim();
    if (limpo === "") return;
    setTarefas((atual) =>
      atual.map((item) =>
        item.id === id ? { ...item, titulo: limpo } : item
      )
    );
  };

  const excluir = (id: number) => {
    setTarefas((atual) => atual.filter((item) => item.id !== id));
  };

  const trocarFiltro = (novo: Filtro) => setFiltro(novo);

  return (
    <Contexto.Provider
      value={{ tarefas, filtro, criar, alternar, renomear, excluir, trocarFiltro }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useTarefas(): ContextoTarefas {
  const contexto = useContext(Contexto);
  if (!contexto) {
    throw new Error("useTarefas precisa de um TarefasProvider acima.");
  }
  return contexto;
}
