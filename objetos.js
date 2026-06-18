

let aluno = {
    nome: "Fabio",
    email: "ffabio17@yahoo.com",
    idade: 25,
    status: true
};

let turma = {
    curso: "ADS", 
    tipo: "Tecnólogo",
    duracao: 2.5
};

turma['curso'] = "Novo valor";
console.log(turma['curso']);

// For.. in loop que permite que a estrutura de um objeto em JS seja totalmente percorrida

for (let dados in turma) {
    console.log(turma[dados]);
}

for (let temp in aluno) {
    console.log(aluno[temp]);
}