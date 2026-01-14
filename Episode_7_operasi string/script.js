let dataString = "abcdef";
let dataChar = dataString.charAt(0);
console.log('character pada index 0 = ${datachar}');
let dataChar = dataString.charAt(1):
console.log('character pada index 1= ${datachar}');
let dataChar = dataString.charAt(2);
console.log('character pada index 2= ${datachar}');
let dataChar = dataString.charAt(3);
console.log('character pada index 3=${atachar}');
let dataChar = dataString.charAt(4);
console.log('character pada index 4= ${datachar}');
let dataChar = dataString.charAt(5);
console.log('character pada index 5 = ${datachar}');

let namaDepan = "kairi";
let namaBelakang = "kumar";

let namaLengkap = namaDepan.concat('',namaBelakang,'si keren');
console.log(namaLengkap);

console.log(namaLengkap.indexOf('k'));
console.log(namaLengkap.indexOf('c'));
console.log(namaLengkap.indexOf('u'));
console.log(namaLengkap.indexOf('u'));

let namaLengkap_5_12 = namaLengkap.substring(5,12);
console.log(namaLengkap_5_12);
console.log(namalengkap.substring(12,5));

console.log(namaLengkap.slice(5,12));
console.log(namalengkap.slice(12,5));

namaLengkap = namaLengkap.replace('Kairi Kumar','Muhhamad Asep');
console.log(namalengkap);

console.log(namaLengkap.toLowerCase());

console.log(namaLengkap.toUpperCase());

let dataString2 ='10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

let dataString3 = '10.125';
console.log(typeof dataString3);
let dataFloat = parseFloat(dataString3);
console.log(dataFloat);
console.log(typeof dataFloat);