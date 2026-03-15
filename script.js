
const form = document.getElementById('converterForm')

form.addEventListener('submit', function(event){
    event.preventDefault()

    const valor = parseFloat(document.getElementById('ivalor').value)
    const moedaDe = document.getElementById('ide').value
    const moedaPara = document.getElementById('ipara').value

    if(moedaDe === moedaPara){
        alert("Selecione moedas diferentes para converter")
        return
    }

    buscarCotacao(valor, moedaDe, moedaPara)
})

async function buscarCotacao(valor, de, para) {
    try {
        console.log("Iniciando busca...")
        const url = `https://open.er-api.com/v6/latest/${de}`
        const resposta = await fetch(url)
        const dados = await resposta.json()
        const cotacao = dados.rates[para]
        const resultado = valor * cotacao

        document.getElementById("iresultado").value = resultado.toFixed(2)
    } catch (erro) {
        console.error("Erro ao buscar cotação:", erro)
        alert("Erro ao buscar cotação da moeda.")
    }
}