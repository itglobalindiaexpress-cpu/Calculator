function calculate() {
  let amount = Number(document.getElementById("amount").value);

  if (!amount) {
    document.getElementById("result").innerHTML = "Please enter an amount";

    return;
  }

  let eighteenPercent = amount * 0.18;
  let subtracted = amount - eighteenPercent;

  document.getElementById("result").innerHTML =
    `18% of ₹${amount} = ₹${eighteenPercent.toFixed(2)}<br>₹${amount} - ₹${eighteenPercent.toFixed(2)} = ₹${subtracted.toFixed(2)}`;
}

function subtract() {
  let number1 = Number(document.getElementById("number1").value);

  let number2 = Number(document.getElementById("number2").value);

  if (isNaN(number1) || isNaN(number2)) {
    document.getElementById("subtractResult").innerHTML =
      "Please enter both numbers";

    return;
  }

  let result = number1 - number2;

  document.getElementById("subtractResult").innerHTML =
    `${number1} - ${number2} = ${result.toFixed(2)}`;
}

function autoSubtract() {
  let number1 = document.getElementById("number1").value;

  let number2 = document.getElementById("number2").value;

  if (number1 && number2) {
    subtract();
  } else {
    document.getElementById("subtractResult").innerHTML = "";
  }
}
