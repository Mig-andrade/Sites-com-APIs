
/*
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

*/

const form = document.getElementById('form');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const icone1 = document.getElementById('cloudIcon');
    const icone2 = document.getElementById('waterIcon');
    let latitude = 0;
    let longitude = 0;

    const municipio = document.getElementById('Cidade').value;
    switch (municipio) {
        case 'sumare':
            latitude = -22.82194;
            longitude = -47.26694;
            break;
        case 'nova-odessa':
            latitude = -22.7828;
            longitude = -47.2944;
            break;
        case 'hortolandia':
            latitude = -22.8583;
            longitude = -47.2200;
            break;
        case 'americana':
            latitude = -22.7372;
            longitude = -47.3314;
            break;
        case 'paulinia':
            latitude = -22.7633;
            longitude = -47.1542;
            break;
        case 'campinas':
            latitude = -22.9060;
            longitude = -47.0616;
            break;
        case 'monte-mor':
            latitude = -22.9464;
            longitude = -47.3117;
            break;
        case 'santa-barbara':
            latitude = -22.7539;
            longitude = -47.4144;
            break;
    }

    let valor = await buscarClima(latitude, longitude);

    icone1.style.display = 'inline';
    icone2.style.display = 'inline';

    for (let i = 0; i < 7; i++) {

        document.getElementById(`temp${i + 1}`).innerHTML = `${valor.daily.temperature_2m_max[i]}°C <b id = "fadedColor">${valor.daily.temperature_2m_min[i]}°C</b>`;

    }

    document.getElementById('txtTemp').innerHTML = `${valor.current.temperature_2m}°C `;
    document.getElementById('txtUmid').innerHTML = `${valor.current.relative_humidity_2m}%`;
    document.getElementById('txtMax').innerHTML = `Máxima: ${valor.daily.temperature_2m_max[0]}°C`;
    document.getElementById('txtMin').innerHTML = `Mínima: ${valor.daily.temperature_2m_min[0]}°C`;

})

async function buscarClima(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,weather_code&timezone=America/Sao_Paulo`;

    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('Erro na requisição');

        const dados = await resp.json();
        return dados;

    } catch (error) {
        console.error("Erro ao obter dados meteorológicos:", error);
    }
}




function mostrarDia(diasParaFrente) {
    const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const dataHoje = new Date();
    const novaData = new Date(dataHoje);

    novaData.setDate(dataHoje.getDate() + diasParaFrente);
    const indice = novaData.getDay();

    return dias[indice];
}

let diaNum = [];

for (let i = 0; i < 7; i++) {
    diaNum[i] = mostrarDia(i);
    document.getElementById(`dia${i + 1}`).innerHTML = diaNum[i];

}




