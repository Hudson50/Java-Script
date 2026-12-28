/*
    Functions / Funcoes
        - Trecho de codigos que é executado
            SOMENTE quando solicitado ( Parente gente boa )
        - Treco de códigos que póde ser Reutilizado várias vezes

    [ ] O que e uma funcao e como usar
    [ ] Funcao VOID (vazia)
    [ ] Funcao com parametros
    [ ] Funcao Return
    [ ] Arrow Function
*/


/* void */

function digameunome() {
    const nome = "Hudson"
    console.log(nome)
}


/* parametros */



function soma(numero1, numero2) {
    const resultado = numero1 + numero2
    console.log(resultado)
}

/*soma(2,3)*/

/* Return

    function soma(numero1, numero2) {
        const resultado = numero1 + numero2
        return resultado /// nao importa o resultado da soma, ele voltara esse valor, mas como esta "resultado, ele voltara o resultado da soma"
    }

    const resultadodasoma = soma(30, 290)
    console.log(resultadodasoma)
*/

function estaendividado(receita, gastos) {
    if (receita > gastos) {
        return "NAO ESTA ENDIVIDADO"
    } else {
        return "ESTA ENDIVIDADO"
    }
}

const maria= estaendividado(3000, 2500)
const joao= estaendividado(5000, 5500)


/* Arrow Function  (Funcao flecha) */

function abacate(){} // forma classica

const digaMeunome = () => { // forma moderna
    console.log("hudson")
}

digaMeunome()