var count = 0;
var numberElement = document.getElementById("number");

document.getElementById("addBtn").addEventListener("click", function() {
  count = count + 1;
  numberElement.innerHTML = count;
});

document.getElementById("subBtn").addEventListener("click", function() {
  count = count - 1;
  numberElement.innerHTML = count;
});

document.getElementById("resetBtn").addEventListener("click", function() {
  count = 0;
  numberElement.innerHTML = count;
});