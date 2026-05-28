import './Botao.css'

const Botao = (props) => {
    return (
        <button type={props.type} className="botao">
            {props.children}
        </button>
    )
};

export default Botao;
