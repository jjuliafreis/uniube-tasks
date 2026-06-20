# Minhas Tarefas

Aplicativo de lista de tarefas feito em React com TypeScript. A pessoa escreve
uma tarefa, marca como concluída, edita, remove e filtra entre todas, pendentes
e concluídas. Tudo fica salvo no próprio navegador.

## Funcionalidades

- Adicionar uma tarefa nova.
- Marcar e desmarcar como concluída.
- Editar o texto de uma tarefa.
- Remover uma tarefa, com confirmação antes.
- Filtrar a lista por Todas, Pendentes e Concluídas.
- Contagem de tarefas pendentes.
- As tarefas continuam salvas mesmo depois de fechar a página, usando o
  localStorage.

## Como o código está organizado

```
src/
  index.tsx                  ponto de entrada da aplicação
  index.css                  estilo do fundo e da página
  App.tsx                    estrutura da tela, formulário e filtros
  App.css                    estilo do cartão e da lista
  context/
    TarefasContext.tsx       estado das tarefas e gravação no navegador
  components/
    Lista.tsx                aplica o filtro e mostra os itens
    Item.tsx                 uma tarefa, com editar, concluir e remover
```

O estado fica em um contexto do React, guardado com useState, e qualquer
alteração é salva no localStorage por um useEffect.

## Como rodar

```
npm install
npm start
```

A aplicação abre em http://localhost:3000.

## Feito por Júlia, RA 5165443
