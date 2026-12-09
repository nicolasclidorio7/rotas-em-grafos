class Grafo {
  constructor() {
    this.nos = {};
    this.adjacencia = {};
  }

  adicionarNo(id, x, y) {
    this.nos[id] = { id, x, y };
    if (!this.adjacencia[id]) {
      this.adjacencia[id] = [];
    }
  }

  adicionarAresta(origem, destino, custo, bidirecional = true) {
    this.adjacencia[origem].push({ to: destino, cost: custo });
    if (bidirecional) {
      this.adjacencia[destino].push({ to: origem, cost: custo });
    }
  }

  vizinhos(id) {
    return this.adjacencia[id] || [];
  }
}

function heuristicaEuclidiana(grafo, atual, objetivo) {
  const a = grafo.nos[atual];
  const b = grafo.nos[objetivo];
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function reconstruirCaminho(veioDe, inicio, fim) {
  const caminho = [];
  let atual = fim;
  while (atual) {
    caminho.push(atual);
    if (atual === inicio) break;
    atual = veioDe[atual];
  }
  return caminho.reverse();
}

function buscarCaminho(grafo, inicio, objetivo, modo = "dijkstra") {
  const gScore = {};
  const fScore = {};
  const veioDe = {};
  const visitados = [];
  const aberta = [inicio];

  for (const id of Object.keys(grafo.nos)) {
    gScore[id] = Infinity;
    fScore[id] = Infinity;
    veioDe[id] = null;
  }

  gScore[inicio] = 0;
  const hInicial = modo === "dijkstra" ? 0 : heuristicaEuclidiana(grafo, inicio, objetivo);
  fScore[inicio] = hInicial;

  let melhorCustoObjetivo = Infinity;

  while (aberta.length > 0) {
    aberta.sort((a, b) => fScore[a] - fScore[b]);
    const atual = aberta.shift();

    if (modo === "bstar" && fScore[atual] > melhorCustoObjetivo) {
      continue;
    }

    visitados.push(atual);

    if (atual === objetivo) {
      if (modo === "bstar") {
        melhorCustoObjetivo = Math.min(melhorCustoObjetivo, gScore[atual]);
        continue;
      }
      break;
    }

    for (const aresta of grafo.vizinhos(atual)) {
      const viz = aresta.to;
      const custoTentativa = gScore[atual] + aresta.cost;

      if (custoTentativa < gScore[viz]) {
        veioDe[viz] = atual;
        gScore[viz] = custoTentativa;
        const h = modo === "dijkstra" ? 0 : heuristicaEuclidiana(grafo, viz, objetivo);
        fScore[viz] = custoTentativa + h;

        if (viz === objetivo && modo === "bstar") {
          melhorCustoObjetivo = Math.min(melhorCustoObjetivo, custoTentativa);
        }

        if (!aberta.includes(viz)) {
          aberta.push(viz);
        }
      }
    }
  }

  const caminho = reconstruirCaminho(veioDe, inicio, objetivo);
  return {
    algoritmo: modo,
    caminho,
    custoTotal: gScore[objetivo],
    visitados
  };
}

const grafo = new Grafo();
grafo.adicionarNo("A", 0, 2);
grafo.adicionarNo("B", 2, 4);
grafo.adicionarNo("C", 2, 0);
grafo.adicionarNo("D", 4, 4);
grafo.adicionarNo("E", 4, 1);
grafo.adicionarNo("F", 6, 3);
grafo.adicionarNo("G", 8, 2);

grafo.adicionarAresta("A", "B", 3);
grafo.adicionarAresta("A", "C", 2);
grafo.adicionarAresta("B", "D", 4);
grafo.adicionarAresta("C", "E", 5);
grafo.adicionarAresta("B", "E", 2);
grafo.adicionarAresta("D", "F", 3);
grafo.adicionarAresta("E", "F", 2);
grafo.adicionarAresta("E", "G", 7);
grafo.adicionarAresta("F", "G", 2);

function executar(modo) {
  const res = buscarCaminho(grafo, "A", "G", modo);
  const tbody = document.getElementById("corpo-tabela");
  tbody.innerHTML = `
    <tr>
      <td>${res.algoritmo.toUpperCase()}</td>
      <td>${res.caminho.join(" → ")}</td>
      <td>${res.custoTotal}</td>
      <td>${res.visitados.join(", ")} (${res.visitados.length})</td>
    </tr>
  `;
  document.getElementById("saida").textContent = JSON.stringify(res, null, 2);
}

function compararTodos() {
  const modos = ["dijkstra", "astar", "bstar"];
  const resultados = modos.map(m => buscarCaminho(grafo, "A", "G", m));
  const tbody = document.getElementById("corpo-tabela");
  tbody.innerHTML = resultados.map(res => `
    <tr>
      <td>${res.algoritmo.toUpperCase()}</td>
      <td>${res.caminho.join(" → ")}</td>
      <td>${res.custoTotal}</td>
      <td>${res.visitados.join(", ")} (${res.visitados.length})</td>
    </tr>
  `).join("");
  document.getElementById("saida").textContent = JSON.stringify(resultados, null, 2);
}
