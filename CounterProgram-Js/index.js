// Counter Program

let count = 0;

document.getElementById(`decreasebtn`).onclick = function () {
  count--;
  document.getElementById(`score`).textContent = count;
  console.log(count);
}

document.getElementById(`resetbtn`).onclick = function() {
  count = 0;
  document.getElementById(`score`).textContent = count;
  console.log(count);
}

document.getElementById(`increasebtn`).onclick = function() {
  count++;
  document.getElementById(`score`).textContent = count;
  console.log(count);
}