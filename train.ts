/* TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin
va array ichidagi har bir raqam uchun raqamni ozi va hamda 
osha raqamni kvadratidan tashkil topgan object hosil qilib, 
hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: 
getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

*/
function getSquareNumbers(arr: number[]) {
  return arr.map((raqam) => {
    return {
      number: raqam,
      square: raqam*raqam,
    };
  });
}

console.log(getSquareNumbers([4, 5, 6]));
// [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}]
































































// TASK L: 

// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// function reverseSentence(gap) {
//   const sozlar = gap.split();

//   const teskari = sozlar.map((soz) => {
//     return soz.split("").reverse().join("");
//   });

//   return teskari.join(" ");
// }

// console.log(reverseSentence("we like coding!"));