
const form = document.getElementById('form');
const inputCep = document.getElementById('CEP');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const cepDigitado = inputCep.value;

    if (!cepDigitado) {
        alert('Por favor, digite um CEP.');
        return;
    }

    buscarCEP(cepDigitado);
})



async function buscarCEP(cep) {
    const url = `https://brasilapi.com.br/api/cep/v1/${cep}`;

    try {
        const resp = await fetch(url);
        if (!resp.ok) {
            throw new Error('A requisição do CEP falhou: ${resp.status}');
        }
        const dados = await resp.json();
        console.log(dados);
        
        const divResultado = document.getElementById('resultado');
        divResultado.innerHTML = `
            <p><b>Cidade:</b> ${dados.city} - ${dados.state}</p>
            <p><b>Bairro:</b> ${dados.neighborhood}</p>
            <p><b>Rua:</b> ${dados.street}</p>
        `
    } catch (error) {
        alert('Erro na API do CEP.', error.message);
    }
}
