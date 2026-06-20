import { useState, KeyboardEvent } from "react";
import { useTarefas, Tarefa } from "../context/TarefasContext";

function Item({ tarefa }: { tarefa: Tarefa }) {
  const { alternar, renomear, excluir } = useTarefas();

  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState(tarefa.titulo);
  const [confirmar, setConfirmar] = useState(false);

  const salvar = () => {
    if (texto.trim() === "") return;
    renomear(tarefa.id, texto);
    setEditando(false);
  };

  const cancelar = () => {
    setTexto(tarefa.titulo);
    setEditando(false);
  };

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === "Enter") salvar();
    if (evento.key === "Escape") cancelar();
  };

  if (editando) {
    return (
      <li className="item editando">
        <input
          className="entrada-edicao"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          onKeyDown={aoTeclar}
          autoFocus
        />
        <div className="botoes">
          <button className="mini salvar" onClick={salvar}>
            Salvar
          </button>
          <button className="mini" onClick={cancelar}>
            Cancelar
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`item ${tarefa.feita ? "feita" : ""}`}>
      <button
        className="bolinha"
        onClick={() => alternar(tarefa.id)}
        aria-label="Concluir tarefa"
      />
      <span className="texto-item">{tarefa.titulo}</span>
      <div className="botoes">
        {confirmar ? (
          <>
            <span className="pergunta">Remover?</span>
            <button className="mini remover" onClick={() => excluir(tarefa.id)}>
              Sim
            </button>
            <button className="mini" onClick={() => setConfirmar(false)}>
              Não
            </button>
          </>
        ) : (
          <>
            <button className="mini" onClick={() => setEditando(true)}>
              Editar
            </button>
            <button className="mini remover" onClick={() => setConfirmar(true)}>
              Excluir
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default Item;
