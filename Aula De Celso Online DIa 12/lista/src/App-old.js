//importa a biblioteca para criar estados
import { useState } from 'react';

function App() {
    //Cria uma lista array de objetos
    const [aluno, setAluno] = useState([
        {id:1, nome: 'Caio', nota: 8},
        {id:2, nome: 'Maria', nota: 9},
        {id:3, nome: 'João', nota: 7}
    ]);

    //Estado para armazenar o nome no input
    const [nome, setNome] = useState('');

    //Estado para armazenar a nota no input
    const [nota, setNota] = useState('');

    //Função para adicionar um novo aluno
    const adicionarAluno = () => {
        //função para verificar se o campo está vazio
        if(nome.trim() === ''){
            alert('Digite o nome do aluno!');
            return;
        }
    //Função para verificar se o campo está vazio
        if(nota.trim() === ''){
            alert('Digite a nota do aluno!');
            return;
        }
        //Criar um objeto aluno
        const novoAluno = {
            //gerar id simples com data
            id: Date.now(),
            //Guarda o nome do aluno no objeto
            nome: nome,
            //Guarda a nota do aluno no objeto
            nota: parseFloat(nota)
        };

        //Adiciona o novo aluno na lista de alunos
        setAluno([...aluno, novoAluno]);

        //Limpa os campos de input
        setNome('');
        setNota('');

    };
    return (
        <div className="Container">
            <h1>Lista de Alunos</h1>
{/* input para adicionar alunos */}
            <input
                type="text"
                placeholder="Digite Nome do aluno"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            {/* input para adicionar nota do aluno */}
            <input
                type="number"
                placeholder="Digite a Nota do aluno"
                value={nota}
                onChange={(e) => setNota(e.target.value)}
            />
            {/* Botão para adicionar aluno */}
            <button onClick={adicionarAluno}>Adicionar Aluno</button>
            {/*Exibir a Lista não ordenada de alunos */}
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