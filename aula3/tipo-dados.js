/* 
Tipos de Dados
    STRINGS -> TEXTOS
    NUMBERS -> NUMEROS
    BOOLEAN -> BOOLEANO
    OBJECT -> OBJETOS
    NULL
    ARRAY -> MATRIZ



    STRINGS -> TEXTOS

    const texto = "Hudson"  /// "", '', aspas duplas ou simples sao a mesma coisa, fica ao seu gosto ///

    const text = `aslkhjoiehjrf  
    kljhbkljwerf`   /// "" ou ''  nao permite quebra de linha, mas ja `` crases para a esquerda, permite a quebra de linhas ///

    const frase = "variaveis"
    const tex = `é possivel colocar outras ${frase} dentro da frase `  /// oque nao e possivel fazer com "" ou '' ///




    NUMBERS -> NUMEROS

    const numero = 20 + 50 

    ///
        pode-se usar os operadores aritmeticos
        + adição
        - subtrair
        * multiplicar
        / divisao
    
    ///





    BOOLEAN -> BOOLEANO

    const variavel = true   /// true= verdadeiro, false= falso --- Mas nao e uma confirmacao para mostrar na tela, e para confirmacao se algum campo foi preenchido por exemplo///



    OBJECT -> OBJETOS


    const nome = "Hudson"
    const idade = 30
    const casado = false


    const usuario = {      /// e uma agrupacao de informacoes para nao precisar criar varias variaveis ///
        nome: "Hudson",
        idade: 30,
        casado: false
    }


    console.log(usuario.nome)   /// caso queira pegar somente uma informacao em vez de todas, e so colocar ponto, depois do nome da variavel  (usuario.nome) ///





    NULL


    NULL é quando vc tem algum campo obrigatorio, mas o campo anterior foi preenchido de uma forma que esse outro campo é irrelevante

    EXEMPLO

    nome: "Hudson",
    idade: 30,
    casado: false;
    conjulge: NULL   ///nao tem como colocar o nome do conjulge, sendo que ele nao e casado///


    ARRAY -> MATRIZ

    e outro tipo de agrupacao que posso guardar qualquer coisa, 


    const numeros =[983, 322, 23, 45]
    const usuarios = ["Joao", "Maria", "Beto"]
    const meuArray = [
        {
            nome: "Helen",
            idade: 30,
            casado: false,
            conjuge: null
        } ,
        {
            nome: "Hudson",
            idade: 21,
            casado: true,
            conjuge: "Leticia",
        }
    ]
    console.log(usuarios[0])  // se eu quiser pegar somente um valor, e colocado dentro de [colchetes], a sua posicao, e as posicoes e comecado a contar do zero 0 //

*/











