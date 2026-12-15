const x = 4;
const y = 5;

const soma = x + y;
const subtracao = x - y;

const multiplicacao = x * y;
const divisao = x / y;

const modulo = x % y; // resto da divisão retornando o resto da divisao inteira entre dois numeros

console.log(soma);
console.log(subtracao);

console.log(multiplicacao);
console.log(divisao);

console.log(modulo);


let z = 1; 

z++; // incrementar, aumentar uma unidade.

console.log(z);

let a = 10;

a-- // decrementar, diminuir uma unidade.

console.log(a);



// OPERADORES DE COMPARAÇÂO ABAIXO 

const f = 1
const g = 2

console.log(f < g); // retorna true (verdadeiro) ja que 1 é menor do que 2
console.log(f > g); // retorna false (falso) ja que 1 é nao é maior do que 2

console.log(f <= g); //  retorna true (verdadeiro) ja que 1 é menor ou igual do que 2
console.log(f >= g); //  retorna false (falso) ja que 1 é nao é maior ou igual  do que 2

console.log(f == g); // retorna false (falso) ja que 1 nao e igual a 2
console.log(f != g); // sinal de diferente de, retorna true (verdadeiro) ja que 1 é diferente de 2


// OPERADORES LOGICOS ABAIXO

console.log(f < g && f > g); // retornará falso ja que, utilizando o operador logico && (E, AND) temos que obter os dois valores true
console.log(f < g && f != g); // retoranará verdadeiro ja que, utilizando o operador logico && (E, AND) temos que obter os dois valores true

console.log(f < g || f > g); // retornará verdadeiro ja que, utilizando o operador logico || (OU, OR), recebemos o valor true se apenas um dos lados for true 

console.log(!true); // retornará falso ja que o operador logico ! (NAO, NOT), inverte o valor
console.log(!false); // retornará true ja que o operador logico ! (NAO, NOT), inverte o valor

