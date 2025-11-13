//1 hour = 60 minutes

function hourToMinutes(hours) {
    let result =  hours * 60;
    console.log(result);
    return result;
}

let a = hourToMinutes(10);
let b = hourToMinutes(20);

console.log(a);
console.log(b);

let dayToHours = function(days) {
    return days * 24
}

let c = dayToHours(1);
console.log(c);

//variable declaration
let balance = 1;
let stock = 50;
let price = 5;
let quantity = 8;

//1.check if we have stock
 let isStock = checkStock(balance, stock, price, quantity);
function checkStock(balance, stock, price, quantity) {
    let totalStock = stock * price;
    if(totalStock >= balance) {
        console.log('Stock bahut hai');
        return totalStock;
    } 
    else {
        console.log('stock nhi hai');
        return totalStock;
    }
 }

 let totalBuyStock = buyStock(balance, stock, price);

 function buyStock(balance, stock, price){
    let numberStock = balance/price;
    if(numberStock >= 1) {
        console.log('Total stock = ' + numberStock);
        return numberStock;
    }
    else{
      console.log('Paise khatam ho gaye, ab mujhe loan lena padega');
    return 0;
    }
 }

 console.log(totalBuyStock);

