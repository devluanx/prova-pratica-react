import { useState } from 'react';
import ListaDuvidas from './components/ListaDuvidas'
import './App.css';
import Header from './components/Header';
import CardConceito from './components/CardConceito';
function App() {
  const [revisados, setRevisados] = useState([]);

  const conteudos = [
    {
      titulo: "1. Git e GitHub",
    explicacao: "Git é um sistema de controle de versão distribuído que permite rastrear alterações em arquivos e colaborar com outros desenvolvedores. GitHub é uma plataforma baseada na web que hospeda repositórios Git e oferece recursos adicionais, como gerenciamento de projetos e colaboração.",
    exemplo: "Exemplo de uso do Git e GitHub: 1. Inicializar um repositório Git local:  git init 2. Adicionar arquivos ao repositório: git add . 3. Fazer um commit das alterações:   git commit -m 'Mensagem do commit' 4. Criar um repositório no GitHub e conectar o repositório local a ele:   git remote add origin <URL do repositório> 5. Enviar as alterações para o GitHub:  git push -u origin master",
    erro: "Erro comum ao usar Git e GitHub: 1. Esquecer de adicionar arquivos antes de fazer um commit, resultando em commits vazios. 2. Não resolver conflitos de merge corretamente, o que pode levar a perda de alterações.",
    correcao: "Correção para os erros comuns:1. Sempre use 'git add .' ou 'git add <arquivo>' antes de fazer um commit para garantir que todas as alterações sejam incluídas. 2. Ao enfrentar conflitos de merge, revise cuidadosamente os arquivos conflitantes, faça as alterações necessárias e use 'git add <arquivo>' para marcar os conflitos como resolvidos antes de fazer o commit.",
  },
  {
    titulo: "2. Node.js e npm",
    explicacao: "Node.js é um ambiente de execução de JavaScript no lado do servidor, permitindo que você execute código JavaScript fora do navegador. npm (Node Package Manager) é o gerenciador de pacotes padrão para Node.js, permitindo instalar e gerenciar bibliotecas e dependências.",
    exemplo: "Exemplo de uso do Node.js e npm: 1. Instalar o Node.js em seu sistema. 2. Criar um novo projeto Node.js: mkdir meu-projeto && cd meu-projeto 3. Inicializar o projeto com npm: npm init -y 4. Instalar uma biblioteca, por exemplo, Express: npm install express 5. Criar um arquivo 'index.js' e escrever código Node.js para criar um servidor web.",
    erro: "Erro comum ao usar Node.js e npm: 1. Esquecer de instalar dependências antes de executar o código, resultando em erros de módulo não encontrado. 2. Usar versões incompatíveis de pacotes, causando conflitos e falhas na execução.",
    correcao: "Correção para os erros comuns: 1. Sempre execute 'npm install' para instalar todas as dependências listadas no arquivo package.json antes de executar o código. 2. Verifique a compatibilidade das versões dos pacotes e use 'npm outdated' para identificar pacotes desatualizados, atualizando-os conforme necessário.",
  },

  {
    titulo: "3. React e JSX",
    explicacao: "React é uma biblioteca JavaScript para criar interfaces de usuário. JSX é uma sintaxe que permite escrever código HTML dentro do JavaScript, facilitando a criação de componentes React.",
    exemplo: "Exemplo de uso do React e JSX: 1. Criar um novo projeto React: npx create-react-app meu-app 2. Navegar para o diretório do projeto: cd meu-app 3. Iniciar o servidor de desenvolvimento: npm start 4. Criar um componente React em 'src/App.js' e escrever código JSX para definir a interface do usuário.",
    erro: "Erro comum ao usar React e JSX: 1. Esquecer de importar componentes ou bibliotecas necessárias. 2. Usar sintaxe inválida no JSX, como não fechar tags corretamente.",
    correcao: "Correção para os erros comuns: 1. Certifique-se de importar todos os componentes e bibliotecas necessárias no topo do arquivo. 2. Verifique se todas as tags JSX estão fechadas corretamente e se a sintaxe está em conformidade com as regras do JSX.",
  },

  {
    titulo: "4. Componentes e Props",
    explicacao: "Componentes são blocos reutilizáveis de código que representam partes da interface do usuário. Props (propriedades) são parâmetros passados para os componentes, permitindo personalizar seu comportamento e aparência.",
    exemplo: "Exemplo de uso de Componentes e Props: 1. Criar um componente funcional em React: function MeuComponente(props) { return <h1>{props.titulo}</h1>; } 2. Usar o componente em outro lugar, passando uma prop: <MeuComponente titulo='Olá, mundo!' />",
    erro: "Erro comum ao usar Componentes e Props: 1. Esquecer de passar as props necessárias para o componente, resultando em valores indefinidos. 2. Tentar modificar diretamente as props dentro do componente, o que não é permitido.",
    correcao: "Correção para os erros comuns: 1. Sempre verifique se todas as props necessárias estão sendo passadas ao componente. 2. Use o estado (state) do componente para armazenar valores que podem mudar, em vez de tentar modificar as props diretamente.",
  },

  {
    titulo: "5. Estado e Hooks",
    explicacao: "Estado é uma propriedade que permite aos componentes React armazenar e gerenciar dados que podem mudar ao longo do tempo. Hooks são funções especiais que permitem usar estado e outras funcionalidades do React sem escrever uma classe.",
    exemplo: "Exemplo de uso de Estado e Hooks: 1. Criar um componente funcional com estado usando o hook 'useState': function MeuComponente() { const [contador, setContador] = useState(0); return <button onClick={() => setContador(contador + 1)}>Clique aqui</button>; } 2. Usar o hook 'useEffect' para executar efeitos colaterais: useEffect(() => { // Código a ser executado após a renderização }, []);",
    erro: "Erro comum ao usar Estado e Hooks: 1. Esquecer de inicializar o estado corretamente ao declarar o hook 'useState'. 2. Executar efeitos colaterais em loop infinito ao não especificar as dependências corretamente no hook 'useEffect'.",
    correcao: "Correção para os erros comuns: 1. Certifique-se de inicializar o estado corretamente ao declarar o hook 'useState'. 2. Especifique as dependências corretamente no hook 'useEffect' para evitar loops infinitos.",
  },

  {
    titulo: "6. Eventos e Validação",
    explicacao: "Eventos são ações que podem ser disparadas pelo usuário, como cliques ou digitação. Validação é o processo de verificar se os dados inseridos pelo usuário estão corretos.",
    exemplo: "Exemplo de uso de Eventos e Validação: 1. Lidar com eventos de clique em um botão: <button onClick={handleClick}>Clique aqui</button> 2. Validar um formulário antes de enviá-lo: const isValid = validateForm(formData); if (isValid) { // Enviar formulário }",
    erro: "Erro comum ao usar Eventos e Validação: 1. Não tratar eventos adequadamente, resultando em comportamentos inesperados. 2. Ignorar a validação dos dados, levando a erros no processamento.",
    correcao: "Correção para os erros comuns: 1. Trate eventos de forma segura e eficiente, evitando referências a elementos que podem não existir. 2. Implemente lógica de validação robusta para garantir que os dados estejam corretos antes de serem utilizados.",
  },

  {
    titulo: "7. Listas e Imutabilidade",
    explicacao: "Listas são estruturas de dados que permitem armazenar múltiplos elementos. Imutabilidade é o princípio de que os dados não devem ser modificados após sua criação, promovendo maior previsibilidade e facilidade de manutenção.",
    exemplo: "Exemplo de uso de Listas e Imutabilidade: 1. Criar uma lista de itens: const itens = ['item1', 'item2', 'item3']; 2. Adicionar um novo item à lista sem modificar a original: const novosItens = [...itens, 'item4'];",
    erro: "Erro comum ao usar Listas e Imutabilidade: 1. Modificar diretamente uma lista existente, o que pode causar efeitos colaterais indesejados. 2. Não utilizar métodos imutáveis ao manipular listas, resultando em alterações inesperadas.",
    correcao: "Correção para os erros comuns: 1. Evite modificar diretamente listas existentes, optando por criar novas listas com as alterações desejadas. 2. Utilize métodos imutáveis como 'map', 'filter' e 'reduce' para manipular listas.",
  },

  {
    titulo:"8. Arquitetura web",
    explicacao: "Arquitetura web refere-se à estrutura e organização de um sistema web, incluindo a forma como os componentes interagem entre si e com o usuário. Uma boa arquitetura web promove escalabilidade, manutenibilidade e desempenho.",
    exemplo: "Exemplo de arquitetura web: 1. Separação de camadas: Dividir a aplicação em camadas distintas, como apresentação, lógica de negócios e acesso a dados. 2. Uso de padrões de design: Implementar padrões como MVC (Model-View-Controller) para organizar o código e facilitar a manutenção.",
    erro: "Erro comum ao projetar arquitetura web: 1. Acoplar fortemente os componentes, dificultando alterações futuras. 2. Ignorar princípios de design, resultando em código confuso e difícil de manter.",
    correcao: "Correção para os erros comuns: 1. Promover baixo acoplamento entre os componentes, utilizando interfaces e abstrações. 2. Seguir princípios de design e boas práticas de arquitetura, como SOLID e DRY, para criar um código mais limpo e sustentável.",
  }
  
 ]
  return(
    <>
       <Header/>
       <main className="conteudo-principal">
  <h2>Conteúdos de estudo</h2>

  <div className="contador">
    <h2>Conteúdos revisados: {revisados.length}/8</h2>
  </div>

  {conteudos.map((conteudo) => (
    <CardConceito
      key={conteudo.titulo}
      titulo={conteudo.titulo}
      explicacao={conteudo.explicacao}
      exemplo={conteudo.exemplo}
      erro={conteudo.erro}
      correcao={conteudo.correcao}
      revisado={revisados.includes(conteudo.titulo)}
      aoMarcar={() => {
        setRevisados((anterior) =>
          anterior.includes(conteudo.titulo)
            ? anterior.filter((item) => item !== conteudo.titulo)
            : [...anterior, conteudo.titulo]
        )
      }}
    />
  ))}

</main>
<ListaDuvidas />


<CardConceito/>

    </>

  )
}

export default App;