function sendSignal() {
    console.log('HELP')
}

let i = 0;
while( i < 1000) {
    sendSignal();
    i++;
}

let result = 10;
let j = 1;

while(j <= result) {
    console.log(j);
    j++;
    if(j > result) {
        break;
    }
}