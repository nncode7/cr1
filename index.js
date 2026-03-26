// 1.
const num1 = -5;
console.log(num1 < 0 ? 'Отрицательное' : 'Неотрицательное');

// 2.
const str2 = 'Пример строки';
console.log(str2.length);

// 3.
const str3 = 'Пример';
console.log(str3.charAt(str3.length - 1));

// 4.
const num4 = 8;
console.log(num4 % 2 === 0 ? 'Чётное' : 'Нечётное');

// 5.
const word1 = 'Мир';
const word2 = 'Мама';
console.log(word1.charAt(0) === word2.charAt(0) ? 'Первые буквы совпадают' : 'Не совпадают');

// 6.
const str6 = 'Пример';
if (str6.length > 1) {
  console.log(str6.charAt(str6.length - 2));
}

// 7.
const a7 = 10;
const b7 = 2;
console.log(a7 % b7 === 0 ? 'Делится без остатка' : 'Не делится без остатка');

// 8.
for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// 9.
for (let i = 100; i >= 1; i--) {
  console.log(i);
}

// 10.
const str10 = 'Пример';
const arrLetters = str10.split('');
console.log(arrLetters);

// 11.
const number11 = 12345;
const digits = String(number11).split('').map(Number);
console.log(digits);

// 12.
const number12 = 12345;
const reversedNumber = Number(String(number12).split('').reverse().join(''));
console.log(reversedNumber);

// 13.
const array13 = [];
for (let i = 1; i <= 10; i++) {
  array13.push(i);
}
console.log(array13);

// 14.
const evenNumbers = [];
for (let i = 2; i <= 100; i += 2) {
  evenNumbers.push(i);
}
console.log(evenNumbers);

// 15.
const fractions = [1.23, 4.567, 8.9012];
const roundedFractions = fractions.map(num => Number(num.toFixed(1)));
console.log(roundedFractions);