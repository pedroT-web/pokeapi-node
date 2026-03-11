process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
async function fnConsultarPokemon() {
    const pokemonID = 94

    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonID}`)

    if (resposta.status == 200) {
        const dadosPokemon = await resposta.json()

        console.log("================================")
        console.log("Informações do Pokemon")
        console.log("================================")
        console.log(`Id: ${dadosPokemon.id}`)
        console.log(`Nome: ${dadosPokemon.name}`)
        console.log("================================")
        console.log("Tipos do pokemon")

        const tiposPoke = dadosPokemon.types
        const arrayFormatado = []

        tiposPoke.forEach((tipo, index) => {
            arrayFormatado.push(tipo.type.name)
            // console.log(`Tipo ${index + 1}: ${tipo.type.name}`)
        })
        console.log(arrayFormatado.join(', '))

        console.log("================================")
        console.log("Habilidades")

        const habilidadesPokemon = dadosPokemon.moves

        habilidadesPokemon.forEach((habilidade, index) => {
            arrayFormatado.push(habilidade.move.name)
            // console.log(`habilidade ${index + 1}:  ${habilidade.move.name} `)
        })
        console.log(arrayFormatado.join(', '))

        console.log("================================")
        console.log("Jogos")

        const jogosPokemon = dadosPokemon.game_indices
        jogosPokemon.forEach((jogo, index) => [
            arrayFormatado.push(jogo.version.name)
            // console.log(`Jogo ${index + 1}: ${jogo.version.name}`)
        ])
        console.log(arrayFormatado.join(', '))

        // console.log("================================")
        // const especiesPokemon = await fetch(dadosPokemon.species.url)
        // const dadosEspecies = await especiesPokemon.json()

        // console.log("================================")
        // const urlEvolucao = dadosEspecies.evolution_chain.url
        
        // const respostaEvolucao = await fetch(urlEvolucao)
        // const dadosEvolucao = await respostaEvolucao.json()

        // const idEvolucao = dadosEvolucao.id
        // const respostaEvolucaoChain = await fetch(`https://pokeapi`)
        // console.log(dadosEvolucao)
    } else {
        console.log("================================")
        console.log("Pokemon Não Encontrado")
        console.log("================================")
    }
}

fnConsultarPokemon()