function convertNumber() {
    const num = document.getElementById("input1").value;
    const format = document.getElementById("formatSelect").value;
    const resultDiv = document.getElementById("result");  

    if (isNaN(num)) {  
        resultDiv.innerHTML = "Please enter a valid number.";
        resultDiv.style.color = "red";
        return;
    }

    let result = "";

    if (format === "octal") {
        result = Number(num).toString(8);   
    } else if (format === "hexadecimal") {
        result = Number(num).toString(16).toUpperCase(); 
    }

    resultDiv.innerHTML = `Converted Value: ${result}`;
    resultDiv.style.color = "green";
}
