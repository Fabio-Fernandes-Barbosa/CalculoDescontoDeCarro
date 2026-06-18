let carro = {
    nome: "Fiat uno", 
    marca: "Fiat",
    preco: 8000,
    ano: 2001
};

let percentual_desconto = 10;


for (let propriedade in carro) {

    if (propriedade == "preco") {
        let preco = propriedade; 

        let desconto = (carro[preco] * percentual_desconto ) / 100; 

        let novo_preco = carro[preco] - desconto;

        console.log("Novo preço:  R$ " +  novo_preco + ",00");
    }else {
        console.log(propriedade + ": " + carro[propriedade]);
    }
}