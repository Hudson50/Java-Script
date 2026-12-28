/*

if & Else -> Controlador de Fluxos

    IF (SE)
    Else (SE NAO)

    Operadores de Comparacao
        > maior que 
        < menor que 
        == (= =) igual que (comparando somente o valor, nao esta comparando tipo)
        === (= = =) identico que (esta comparando o valor e o tipo)
        >= (> =) maior ou igual que
        <= (< =) menor ou igual que

*/        

/*
const aluno = "10"

if (aluno == 10 ) {
    console.log('Auluno NOTA 10')
} else {
    console.log("Aluno reprovado")
}



/*
    Desafio:

    Ultilizando If / Else, crie um codigo que
        - verifica se uma cidade e grande ou pequena
        - cidade grande possui mais de 300k de habitantes

*/

const saoPaulo = 3000000
const Pirapora = 200000

if (saoPaulo >= 3*1000000) {
    console.log("Cidade grande")
} else {
    console.log("Cidade pequena")
}


if (Pirapora >= 3000000){
    console.log("Cidade grande")
} else {
    console.log("Cidade pequena")
}