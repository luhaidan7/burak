/* TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda
*/

function hasProperty(obj: Record<string, any>, key: string) {
  return Object.keys(obj).includes(key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true chiqadi
console.log(hasProperty({ name: "BMW", model: "M3" }, "color")); // false chiqadi





























































/* TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]


function objectToArray(obj: Record<string, any>) {
  return Object.entries(obj);
}

console.log(objectToArray({a: 10, b:20}))
console.log(objectToArray({Abduvohid: 21, Bobur:20}))

*/
















































/* TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas. 

function calculateSumOfNumbers(arr: any[]) {
  let sum = 0;

  for (const element of arr) {
    if (typeof element === "number") {
      sum += element;
    }
  }

  return sum;
}

console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
*/






























/*
TASK N:

Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

/*
function palindromCheck(soz: string) {
  const teskari = soz.split("").reverse().join("");
  return soz === teskari;
};

console.log(palindromCheck("dad"));
console.log(palindromCheck("son"));
console.log(palindromCheck("7117"));

*/




















































/* TASK M: 

Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin
va array ichidagi har bir raqam uchun raqamni ozi va hamda 
osha raqamni kvadratidan tashkil topgan object hosil qilib, 
hosil bolgan objectlarni array ichida qaytarsin.
MASALAN: 
getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];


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
*/































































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