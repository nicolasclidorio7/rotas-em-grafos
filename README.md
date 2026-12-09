# Apresentação de Projeto: Estruturas Não Lineares (Grafos) — Dijkstra, A* e B*

Disciplina: Estruturas de Dados (TEC.0422)  
Linguagem: JavaScript (`app.js` integrado a `index.html`)

---

## Estrutura de Arquivos

- `index.html`: interface visual simples com botões, tabela comparativa e área de log.
- `app.js`: implementação da classe `Grafo`, heurística Euclidiana, reconstrução de caminho e algoritmos Dijkstra, A* e B*.
- `README.md`: guia conceitual e roteiro de demonstração.

---

## 1. Conceitos sobre a Estrutura

Um **grafo** $G = (V, E)$ é uma estrutura de dados não linear formada por:
- **Vértices (nós) $V$:** pontos de `A` a `G` com coordenadas `(x, y)`.
- **Arestas $E$:** ligações com **peso/custo** (`cost`) entre vértices.
- **Lista de Adjacência:** cada vértice guarda seus vizinhos e respectivos custos.

### Algoritmos de Busca
- **Dijkstra:** prioriza nós pelo custo acumulado $g(n)$ a partir da origem.
- **A\*:** avalia nós por $f(n) = g(n) + h(n)$, combinando custo acumulado com distância Euclidiana até o destino.
- **B\* (abordagem didática):** usa poda com limite superior (`melhorCustoObjetivo`) para ignorar ramos que já superam o melhor custo conhecido.

---

## 2. Principais Operações (`app.js`)

- `adicionarNo(id, x, y)`: cadastra o vértice e inicializa a lista de adjacência.
- `adicionarAresta(origem, destino, custo, bidirecional)`: cria conexões ponderadas.
- `vizinhos(id)`: consulta os vizinhos de um nó.
- `heuristicaEuclidiana(grafo, atual, objetivo)`: estima a distância até o destino.
- `buscarCaminho(grafo, inicio, objetivo, modo)`: executa `dijkstra`, `astar` ou `bstar`.
- `reconstruirCaminho(veioDe, inicio, fim)`: monta o caminho da origem até o destino.

---

## 3. Uso da Estrutura em Aplicações

- **GPS e Mapas:** cálculo de rotas mais curtas ou econômicas.
- **Jogos Digitais:** movimentação de personagens considerando custos de terreno.
- **Redes de Computadores:** encaminhamento de pacotes de menor custo/latência.
- **Logística:** roteirização de entregas.

---

## 4. Demonstração Executando na Aplicação

1. Extraia o `.zip` em uma pasta local, mantendo `index.html`, `app.js` e `README.md` juntos na mesma pasta.
2. Abra `index.html` no navegador.
3. Clique em **Comparar Todos** para observar `caminho`, `custoTotal`, `visitados` e o JSON no log.
