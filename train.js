/*TASK E: 
Shunday function tuzing,
 u bitta string argumentni qabul qilib
  osha stringni teskari qilib return qilsin.
MASALAN: getReverse("hello") return qilsin "olleh" */

function getReverse(string) {
    const result = string.split("").reverse().join("");
    return result;
}
console.log(getReverse("hello"));
