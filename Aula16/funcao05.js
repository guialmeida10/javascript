//Recursividade é a capacidade que uma função tem de se chamar dentro dela mesma, ou seja, ela chama a si própria. 

function fatorial(n){
    if (n == 1) {
        return 1;
    } else {
        return n*fatorial(n-1);
    }
}

console.log(fatorial(5));