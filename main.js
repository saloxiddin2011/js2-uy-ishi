let strData = prompt("String typedagi ma'lumot kiriting:");

let numData = Number(prompt("Number typedagi ma'lumot kiriting:"));

let boolData = prompt("Boolean typedagi ma'lumot kiriting (true yoki false):");
boolData = (boolData.toLowerCase() === "true"); 

let confirmCheck = confirm("Hamma ma'lumotlarni to'g'ri kiritganingizga ishonchingiz komilmi?");

if (confirmCheck) {
  alert(
    "Siz kiritgan string typedagi ma'lumot: " + strData + "\n" +
    "Siz kiritgan number typedagi ma'lumot: " + numData + "\n" +
    "Siz kiritgan boolean typedagi ma'lumot: " + boolData
  );
} else {
  alert("Siz ma'lumotlarni qaytadan kiritishingiz kerak.");
}