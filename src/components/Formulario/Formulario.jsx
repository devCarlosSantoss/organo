import Botao from "../Botao/Botao";
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa/ListaSuspensa";
import "./Formulario.css";

const Formulario = () => {
  const listaTimes = [
    "Programação",
    "Front-end",
    "Data Science",
    "Devops",
    "UX e Design",
    "Mobile",
    "Inovação e Gestão",
  ];

  const handlerSubmit = (event) => {
    event.preventDefault();
    console.log(event);
  };

  return (
    <section className="formulario">
      <form onSubmit={handlerSubmit}>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <CampoTexto
          obrigatorio={true}
          label="Nome"
          placeholder="Digite seu nome"
          type="text"
        />
        <CampoTexto
          obrigatorio={true}
          label="Cargo"
          placeholder="Digite seu cargo"
          type="text"
        />
        <CampoTexto
          obrigatorio={true}
          label="Imagem"
          placeholder="Informe o endereço da imagem"
          type="url"
        />
        <ListaSuspensa obrigatorio={true} itens={listaTimes} label="Time" />
        <Botao type="submit">Criar Card</Botao>
      </form>
    </section>
  );
};

export default Formulario;
