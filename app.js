function isAlphabet(letters) {
}

//Test cases
console.log(isAlphabet('abc')); // true
console.log(isAlphabet('aBc')); // true
console.log(isAlphabet('abd')); // false - existe c depois de b
console.log(isAlfabeto('a')); // true
console.log(isAlphabet('')); // false - tarefa não concluída
console.log(isAlphabet('abcdefghjiklmnopqrstuvwxyz')); // false - j aparece depois de i
console.log(isAlphabet('tuvwxyz')); // true
console.log(isAlfabeto('XYZ')); // true
console.log(isAlphabet('mnoprqst')); // false - q aparece antes de r
