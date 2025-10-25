function convert() {
  const value = parseFloat(document.getElementById("textbox").value);
  const toF = document.getElementById("toFahrenheit").checked;
  const toC = document.getElementById("toCelsius").checked;
  const result = document.getElementById("result");

  if (isNaN(value)) {
    result.textContent = "Please enter a valid number.";
    return;
  }

  if (toF) {
    const fahrenheit = (value * 9/5) + 32;
    result.textContent = `${value}°C = ${fahrenheit.toFixed(2)}°F`;
  } else if (toC) {
    const celsius = (value - 32) * 5/9;
    result.textContent = `${value}°F = ${celsius.toFixed(2)}°C`;
  } else {
    result.textContent = "Please select a conversion option.";
  }
}
