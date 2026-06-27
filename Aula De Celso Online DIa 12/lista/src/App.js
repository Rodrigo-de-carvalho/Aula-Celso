import React, { useState } from 'react';
import './App.css';

function App() {
    const [aluno, setAluno] = useState([
        { id: 1, nome: 'Caio', nota: 8 },
        { id: 2, nome: 'Maria', nota: 9 },
        { id: 3, nome: 'João', nota: 7 }
    ]);

    const [nome, setNome] = useState('');
    const [nota, setNota] = useState('');

    const adicionarAluno = () => {
        if (nome.trim() === '') {
            alert('Digite o nome do aluno!');
            return;
        }
        if (nota.trim() === '') {
            alert('Digite a nota do aluno!');
            return;
        }

        const novoAluno = {
            id: Date.now(),
            nome: nome,
            nota: parseFloat(nota)
        };

        setAluno([...aluno, novoAluno]);
        setNome('');
        setNota('');
    };

    return (
        <div className="Container">
            <h1>Lista de Alunos</h1>
            <input
                type="text"
                placeholder="Digite Nome do aluno"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            <input
                type="number"
                placeholder="Digite a Nota do aluno"
                value={nota}
                onChange={(e) => setNota(e.target.value)}
            />
            <button onClick={adicionarAluno}>Adicionar Aluno</button>
            <ul>
                {aluno.map((aluno) => (
                    <li key={aluno.id}>
                        {aluno.nome} - Nota: {aluno.nota}
                        {aluno.nota > 7 ? ' - Aprovado' : ' - Reprovado'}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
