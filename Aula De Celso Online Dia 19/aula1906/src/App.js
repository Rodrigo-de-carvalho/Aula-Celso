import {useState} from 'react';

//Componente principal
function App() {

  const [login, setLogin] = useState('');

  const [senha, setSenha] = useState('');

  const [mensagem, setMensagem] = useState('');
  
  function entrar(){
    if(login.trim() === ''){
      setMensagem('Digite o login');
      return;
    }
    if(senha.trim() === ''){
      setMensagem('Digite a senha');
      return;
    }
    if(login === 'admin' && senha === '123456'){
      setMensagem('Bem-vindo, admin!');
    } else {
      setMensagem('Login ou senha incorretos tente novamente');
    }
  }
return (
  <div className="container">
    <h1>Tela De Login</h1>
    <input type="text" placeholder='Digite o login' value={login} onChange={(e) => setLogin(e.target.value)} />
    <br />
    <input type="password" placeholder='Digite a senha' value={senha} onChange={(e) => setSenha(e.target.value)} />
    <br />
    <button onClick={entrar}>Entrar</button>
    <p>{mensagem}</p>
  </div>
);
}

export default App;