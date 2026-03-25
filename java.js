let form = document.getElementById('formulario');

form.addEventListener('Submit', function(e){

    e.preventDefault();

    let valido = true;

    let nome = document.getElementById('nome').value;
    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;

document.getElementById('erronome').textContent = '';
document.getElementById('erroemail').textContent = '';
document.getElementById('errosenha').textContent = '';

if(nome.length < 3) {
    document.getElementById('erronome').textContent = 'nome deve ter pelo menos 3 caracteres.';
    valido = false;
}

if(email.includes('@')){
    document.getElementById('erroemail').textcontent = 'email invalido.'
    valido = false;

}
if(senha.length < 6){
    document.getElementById('errosenha').textcontent = 'senha invalida, deve conter 6 caracteres no minimo.';
    valido = false;
}

if(valido){
    let resultado = document.getElementById('resultado');

    resultado.innerHTML = `

    dados enviados: <br>
    nome: $(nome} <br>
    email: $(email} <br>
    senha: $(senha} <br>
    
    `;
    form.reset();
    
}
})