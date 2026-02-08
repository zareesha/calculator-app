
<!-- saved from url=(0051)file:///C:/Users/Hassan%20Ahmed/Desktop/coding.html -->
<html><head><meta http-equiv="Content-Type" content="text/html; charset=windows-1252"></head><body>let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("calcResult");

document.getElementById("addBtn").addEventListener("click", function() {
    let sum = Number(num1.value) + Number(num2.value);
    result.innerText = "Result: " + sum;
});

document.getElementById("subBtn").addEventListener("click", function() {
    let difference = Number(num1.value) - Number(num2.value);
    result.innerText = "Result: " + difference;
});

document.getElementById("mulBtn").addEventListener("click", function() {
    let product = Number(num1.value) * Number(num2.value);
    result.innerText = "Result: " + product;
});

document.getElementById("divBtn").addEventListener("click", function() {
    if (Number(num2.value) !== 0) {
        let quotient = Number(num1.value) / Number(num2.value);
        result.innerText = "Result: " + quotient;
    } else {
        result.innerText = "Cannot divide by zero!";
    }
});</body></html>