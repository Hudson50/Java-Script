/*
Estrutura de Repeticao - LOOP
    - FOR
        1) INICIALIZACAO - Criar uma variavel e coloca um valor inicial pra ela

        2) CONDICAO - Enquanto for true, o laco continuara iterando.
                        Ele ira verificar antes de cada interacao

        3) EXPRESSAO FINAL - O que ira ocorrer a cada vez que o nosso laco der uma volta
        
        
        for ([inicializacao]; [condicao]; [expressao final]){
        seu codigo aqui
        }

*/
const usuarios = ["Maria", "Gabriela", "Manoela"] // lenght(tamanho do array)


for (let i = 0; i < usuarios.length; i++) {
    console.log(usuarios[i])
}