

const form = document.getElementById('form');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const moedaOrigem = document.getElementById('Moeda1').value;
    const moedaDestino = document.getElementById('Moeda2').value;

    let valor = await buscarCotacao(moedaOrigem, moedaDestino);

    if (valor === null) {
        const origemUSD = await buscarCotacao(moedaOrigem, 'USD');
        const destinoUSD = await buscarCotacao('USD', moedaDestino);

        if (origemUSD === null || destinoUSD === null) {
            document.getElementById('resultado').innerHTML = `<p>Não foi possível realizar a conversão.</p>`;
            return;
        }
        valor = origemUSD * destinoUSD;
    }

    document.getElementById('resultado').innerHTML = `
    <p><b>1 ${moedaOrigem} = ${valor.toFixed(3)} ${moedaDestino}</b></p>`

})


async function buscarCotacao(moedaOrigem, moedaDestino) {
    const url = `https://economia.awesomeapi.com.br/json/last/${moedaOrigem}-${moedaDestino}`;
    const resp = await fetch(url);

    if (!resp.ok) {
        return null;
    }

    const dados = await resp.json();
    const chave = `${moedaOrigem}${moedaDestino}`;

    return Number(dados[chave].bid);
}