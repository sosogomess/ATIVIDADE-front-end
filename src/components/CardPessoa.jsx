export default function CardPessoa( { nome, email, idade, profissao, emoji}) {
const nomeExibido = nome ? nome : "Nome não disponível";
const emailExibido = email ? email : "Email não disponível";
const idadeExibida = idade ? `${idade} anos de idade`: "Idade não disponível";
const profissaoExibida = profissao ? profissao : "Profissão não disponível";
const emojiExibida = emoji ? emoji : "🙂";
    return (
        <div>
            <div>{emojiExibida}</div>
            <h4>{nomeExibido}</h4>
            <p>{emailExibido}</p>
            <p>{idadeExibida}</p>
            <p>{profissaoExibida}</p>
            <hr></hr>
        </div>
    );

}