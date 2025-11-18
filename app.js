/* /* let sehir="İstanbul";
const yas=25;
let ogrenci=true;


console.log(sehir);
console.log(yas);

sehir="ankara";
console.log(sehir);

console.log(typeof sehir);

let a=10;

let b=20;

console.log(a+b);
console.log(a*b);
console.log(a-b);
console.log(a/b);

console.log(typeof a);
console.log(typeof b);


console.log(a==b);


if(a == b){
    console.log("a b ye eşittir");
}else{
    console.log("a b ye eşit değildir");
};
 
let yası=20;
let ehliyet=true;

if(yas>=18 && ehliyet){
    console.log("araba sürebilir");
}
else{
    console.log("araba süremez.");
}
let sayi=1; */
/* while(sayi<=3){
    console.log(sayi);
    sayi++;
}
 */
/* do{
    console.log(sayi);
    sayi++;
}
while(sayi<=3);
 */



/* switch(sayi){
    case 1:
        console.log("sayi 1 e eşittir");
        break;
     case 2:
        console.log("sayi 2 e eşittir");
        break;   
     case 3:
        console.log("sayi 3 e eşittir");
        break;
    default:
         console.log("sayi 1-2-3 e eşit değildir");

} */
  
         
                       

/* function selam(){
     let isim=prompt("isim  giriniz:"); 
    console.log("merhaba", isim);
}

selam(); */

/* 
let sayilar=[1,2,3]
console.log(sayilar);   */

/* let vize=Number(prompt("vize giriniz:"))
let final=Number(prompt("final giriniz:"))
let proje=Number(prompt("proje giriniz:"))
let not=vize*0.2 + final*0.3 + proje*0.5 
if(not>=50){
    alert("notunuz:" + not +" dersi geçtiniz.");
}
else{
    alert("notunuz:" + not +"  dersten kaldıız.");
} */


/* let sayi=Number(prompt("bir sayi gireiniz:"))
if(sayi%2==0){
    alert("sayiniz "+ sayi+" çiftir")
}else{
    alert("sayiniz "+ sayi+" tekdir")
} */

l/* et sayilar = [];     
let asallar = [];

for(let i = 1; i <= 5; i++){
    let sayi = Number(prompt("Bir sayı giriniz:"));
    if(sayi >= 2){
        sayilar.push(sayi);
    }
}

for(let j = 0; j < sayilar.length; j++){
    let bolum = [];
    for(let k = 2; k < sayilar[j]; k++){
        if(sayilar[j] % k == 0){
            bolum.push(k);
        }
    }
    if(bolum.length == 0){
        asallar.push(sayilar[j]);
    }
}

console.log("Girilen sayılar:", sayilar);
console.log("Asal sayılar:", asallar); */


let sayi1=Number(prompt("1.sayiyi gireiniz:"))
let sayi2=Number(prompt("2.sayiyi gireiniz:"))
let yişlem=0

let işlem=Number(prompt("yapıcağınız işlemi giriniz 1.* 2/  3+  4-"))

switch(işlem){
    case 1: yişlem=sayi1*sayi2; break;

    case 2: yişlem=sayi1/sayi2;break;

    case 3: yişlem=sayi1+sayi2;break;

    case 4: yişlem=sayi1-sayi2;break;

    default:alert("yanlış işlem")
}
console.log(yişlem);



