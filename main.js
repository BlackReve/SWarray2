let numeri = [1, 4, 3, 6, 9];

let somma = numeri.reduce((acc, n)=> acc + n)

console.log(somma);

let media = somma / numeri.length
console.log(media);

let valoreMin = numeri.filter(n=> n < media);
console.log(valoreMin);

let valoreMax = numeri.filter(n=> n > media);
console.log(valoreMax);


