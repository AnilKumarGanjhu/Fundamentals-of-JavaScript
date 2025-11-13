let distance = 99;
let fuel = 180; 
let isEngineBroken = true;
let distanceCondition = distance <= 200 && distance >= 100;
if(!isEngineBroken || fuel <= 100) {
    console.log('We are not going anywhere');
}
else if(distance > 200){
    console.log('wont make it');
}
else if(distanceCondition && fuel >= 100){
    console.log('You will Make it');
}
else if(distance <100 && fuel >= 25){
console.log('you can make')
}