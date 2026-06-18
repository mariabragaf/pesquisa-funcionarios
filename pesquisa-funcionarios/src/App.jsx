import { useState } from "react";
import CardFuncionario from "./CardFuncionario";
import styles from "./App.module.css";

function App() {
  const listaFuncionarios = [
    {
      id: 1,
      nome: "Ana Silva",
      cargo: "Desenvolvedora Frontend",
      foto: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      nome: "Carlos Eduardo",
      cargo: "Engenheiro de Software",
      foto: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      nome: "Mariana Souza",
      cargo: "Designer UI/UX",
      foto: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 4,
      nome: "Rafael Lima",
      cargo: "Engenheiro DevOps",
      foto: "https://randomuser.me/api/portraits/men/22.jpg"
    }
  ];

  const [busca, setBusca] = useState("");

  const funcionariosFiltrados = listaFuncionarios.filter(
    (f) =>
      f.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Diretório de Colaboradores 👥</h1>

        <input
          type="text"
          placeholder="Pesquisar por nome..."
          className={styles.barraBusca}
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </header>

      <main className={styles.grid}>
        {funcionariosFiltrados.length > 0 ? (
          funcionariosFiltrados.map((func) => (
            <CardFuncionario
              key={func.id}
              dados={func}
            />
          ))
        ) : (
          <div className={styles.vazio}>
            <p>
              Ops! Nenhum colaborador encontrado
              com este nome. 🤔
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;