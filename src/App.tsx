import { useState, FormEvent } from "react";
import { TarefasProvider, useTarefas, Filtro } from "./context/TarefasContext";
import Lista from "./components/Lista";
import "./App.css";

function NovaTarefa() {
  const { criar } = useTarefas();
  const [valor, setValor] = useState("");

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    criar(valor);
    setValor("");
  };

  return (
    <form className="nova-tarefa" onSubmit={enviar}>
      <input
        className="entrada"
        placeholder="Escreva uma tarefa..."
        value={valor}
        onChange={(evento) => setValor(evento.target.value)}
      />
      <button
        className="botao-criar"
        type="submit"
        disabled={valor.trim() === ""}
      >
        Adicionar
      </button>
    </form>
  );
}

function Filtros() {
  const { filtro, trocarFiltro, tarefas } = useTarefas();
  const pendentes = tarefas.filter((tarefa) => !tarefa.feita).length;

  const opcoes: { chave: Filtro; rotulo: string }[] = [
    { chave: "todas", rotulo: "Todas" },
    { chave: "pendentes", rotulo: "Pendentes" },
    { chave: "feitas", rotulo: "Concluídas" },
  ];

  return (
    <div className="barra-filtros">
      <div className="grupo-filtros">
        {opcoes.map((opcao) => (
          <button
            key={opcao.chave}
            className={`pilula ${filtro === opcao.chave ? "selecionada" : ""}`}
            onClick={() => trocarFiltro(opcao.chave)}
          >
            {opcao.rotulo}
          </button>
        ))}
      </div>
      <span className="contador">{pendentes} pendente(s)</span>
    </div>
  );
}

function App() {
  return (
    <TarefasProvider>
      <div className="fundo">
        <main className="cartao">
          <header className="topo">
            <h1>Minhas Tarefas</h1>
            <p className="subtitulo">Organize o seu dia com tranquilidade.</p>
          </header>
          <NovaTarefa />
          <Filtros />
          <Lista />
          <footer className="assinatura">
            <span>Feito por Júlia</span>
            <span className="ra">RA 5165443</span>
          </footer>
        </main>
      </div>
    </TarefasProvider>
  );
}

export default App;
