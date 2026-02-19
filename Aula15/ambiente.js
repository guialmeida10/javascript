let num = [1, 5, 2, 4, 5, 6, 7, 8, 9, 10];
num.push(11); // Adiciona um elemento no final do vetor
num.sort();
console.log(num);
console.log(`O vetor tem ${num.length} posições`);
console.log(`O primeiro valor do vetor é ${num[0]}`);

let pos = num.indexOf(8);
if(pos == -1){
    console.log('O valor não foi encontrado!');
} else {
    console.log(`O valor 8 está na posição ${pos}`);
}
    