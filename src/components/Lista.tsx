import { useTarefas } from "../context/TarefasContext";
import Item from "./Item";

function Lista() {
  const { tarefas, filtro } = useTarefas();

  const visiveis = tarefas.filter((tarefa) => {
    if (filtro === "feitas") return tarefa.feita;
    if (filtro === "pendentes") return !tarefa.feita;
    return true;
  });

  if (visiveis.length === 0) {
    return <p className="vazio">Sua lista está limpa por enquanto.</p>;
  }

  return (
    <ul className="lista">
      {visiveis.map((tarefa) => (
        <Item key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default Lista;
