// 1. Գրել ֆունկցիա, որը կգեներացնի 5 հատ թիվ մինջև 20 միջակայքը , թվերը պահել սթրինգում 2,15,6,8,9,

// function nums(){
//     let str = '';
//     for(let i = 0; i < 5; i++){
//         str += Math.round(Math.random() * 20) + ',';
//     }
//     return str;
// }

// console.log(nums());


// 2. Գրել Ֆունկցիա, որը յուրաքանչուր տրված տարեթվի համար կվերադարձնի այդ տարեթվին համապատասխան դար
//    օրինակ՝ 1000 = 10 դար   1001 = 11 դար   12536 = 126 դար

// function century(year){
//     let dar = Math.ceil(year / 100);
//     return dar + '-rd dar';
// }

// console.log(century(2025));


// 3. Գեներացնել 430_123 մինջև 500_321

// function foo() {
//     return Math.round(Math.random() * (500321 - 430123) + 430123);
// }

// console.log(foo());


// 4. Գեներացնել 430_000 մինջև 500_000 հազարավոր ճշտությամբ

// function foo() {
//     return Math.round(Math.random() * (500 - 430) + 430) * 1000;
// }

// console.log(foo());

// 5. Գրել ֆունկցիա որը կստանա թիվ և կտպի միչև այդ թիվը ընկած 2-ի աստիճան թվերը

// function foo(num) {
//     let x = 2;
//     for(let i = 2; x <= num; i++){
//         console.log(x);
//         x = 2 ** i
//     }
// }

// foo(100)

// 6. Ստեղծել ֆունկցիա որը ստանում է մեկ թվային արգումենտ և տպում է այդ թվի արմատը

// function sqrt(num) {
//     return Math.sqrt(num);
// }

// console.log(sqrt(1024));

// 7. Ստեղծել ֆունկցիա որը ստանում է մեկ թվային արգումենտ և տպում է այդ թվի 1-5 աստիճանները։  Օրինակ fօօ(2) => 2,4,8,16,32 (գրել MATH-ով)

// function foo(num){
//     for(let i = 1; i <= 5; i++){
//         console.log(num ** i);
//     }
// }

// foo(3)

// 8. Ստեղծել ֆունկցիա, որը կստանա 5 արգումենտ Օր․ foo(45,10,20,50,7) և կվերադարձնի այդ թվերից ամենամեծի խորանաևդը:

// function foo(a,b,c,d,e){
//     return Math.cbrt(Math.max(a,b,c,d,e));
// }

// console.log(foo(5,2,1,7,27));

// 9. Ստեղծել ֆունկցիա, որը կվերադարձնի պատահական եռանիշ թիվ:

// function foo() {
//     return Math.round(Math.random() * (999 - 99) + 99);
// }

// console.log(foo());

// 10. Ստեղծել ֆունկցիա, որը կստանա 3 արգումենտ Օր` foo(20,50,7)` և կտպի այս օրինակ` 7 պատահական թիվ 20-50 միջակայքից

function foo(x,y,num){
    for(let i = 0; i < num; i++){
        console.log(Math.round(Math.random() * (y - x) + x));
    }
}

foo(20,50,7);

// *************************************

// console.log(Math.round(Math.random() * 10));

// let x = Math.random() * 10;
// console.log(Math.round(x) + 14);

// function random(n1,n2){
//     return Math.round(Math.random() * (n2 - n1) + n1)
// }

// console.log(random(17, 23));

// *******************************************

// let x = 5 ;

// if(x === x){
//     console.log('nan che');
// }else{
//     console.log('e');
// }

// console.log(typeof typeof NaN);