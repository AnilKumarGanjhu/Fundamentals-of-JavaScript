//1.select by id

let sign = document.getElementById('sign');
console.log(sign);

//2.Modify the text
console.log(sign.textContent);

sign.textContent = 'Anil Kumar Ganjhu';
console.log(sign.textContent);

//3.Modify innerHTML
sign.innerHTML = '<p>HEllo</P>';

//4.change color of font
sign.style.color = 'blue';