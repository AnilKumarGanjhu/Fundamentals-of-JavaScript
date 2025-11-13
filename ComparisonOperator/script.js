let item = 'window';

if(item != 'engine') {
    console.log('not engine');
}

let score = 9;

if(score > 60) {
    console.log('pass');
}
else if(score < 10){
    console.log('lets meet the teacher');
}
else{
    console.log('not pass');
}


let isEngine = item == 'engine';
console.log(isEngine);

//Challenge
let balance = 100;
let itemPrice = 10;

//1.check balance
if(balance >= itemPrice) {
    console.log('I have enough balance to buy items');
    //supose i bought 3 items
    let threeitem = 10 * 3;
    let totalbalance = balance - threeitem;
    console.log(totalbalance);
}
else {
    console.log('i dont have balance');
}

