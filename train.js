/*TASK K: 

Shunday function yozing,
 u string qabul qilsin va string
  ichidagi unli harflar sonini qaytarsin.
MASALAN: countVowels("string") return 1;*/

function countVowels(string) {
    let count = 0;
    for (let harf of string) {
        if ("aeiou".includes(harf.toLowerCase())) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("string"));


/*TASK F:

Yagona string argumentga ega findDoublers nomli function tuzing
Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
true yokida false natija qaytarsin.

MASALAN: findDoublers("hello"); natija true qaytadi.
 Sababi ikki marotaba takrorlangan 'll' harfi mavjud!*/

 /*function findDoublers(word) {
    for (let e of word) {
        if (word.split(e).length - 1 > 1) {
            return true;
        }
    }
    return false;
}
console.log(findDoublers("hello"));*/


/*TASK E: 
Shunday function tuzing,
 u bitta string argumentni qabul qilib
  osha stringni teskari qilib return qilsin.
MASALAN: getReverse("hello") return qilsin "olleh" */

/*function getReverse(string) {
    const result = string.split("").reverse().join("");
    return result;
}
console.log(getReverse("hello"));*/
