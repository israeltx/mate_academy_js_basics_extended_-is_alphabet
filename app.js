function isAlphabet(letters) {
  if (letters.length === 0) {
    return false;
  }

  // check if the letters are the part of the alphabet
  return 'abcdefghijklmnopqrstuvwxyz'.includes(
    letters.toLowerCase(),
  );
}

//Test cases
console.log(isAlphabet('abc')); // true
console.log(isAlphabet('aBc')); // true
console.log(isAlphabet('abd')); // false - existe c depois de b
console.log(isAlphabet('a')); // true
console.log(isAlphabet('')); // false - tarefa não concluída
console.log(isAlphabet('abcdefghjiklmnopqrstuvwxyz')); // false - j aparece depois de i
console.log(isAlphabet('tuvwxyz')); // true
console.log(isAlphabet('XYZ')); // true
console.log(isAlphabet('mnoprqst')); // false - q aparece antes de r