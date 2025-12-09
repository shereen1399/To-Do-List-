
let input = document.querySelector('.input');
let btn = document.querySelector('.btn');
let list = document.querySelector('.list');

let stor = [];
try {
  stor = JSON.parse(localStorage.getItem("mytext")) || [];
} catch {
  stor = [];
}

function addItemToPage(item, index) {
  let div = document.createElement("div");
  div.style.padding = "5px";
  div.style.border = "1px solid black";
  div.style.borderRadius = "5px";
  div.style.margin = "5px 0";
  div.style.width = "200px ";
  div.style.display = "flex ";
  div.style.gap = "5px ";
  
  let span = document.createElement("span");
  span.textContent = item;
  span.style.width = "200px ";

  div.appendChild(span);

  let btnRemove = document.createElement("button");
  btnRemove.textContent = "Delete";
  btnRemove.style.marginLeft = "10px";
 btnRemove.style.borderRadius = "5px";

  btnRemove.style.background= "red";
  btnRemove.style.color= "white";

  btnRemove.addEventListener("click", function () {
    list.removeChild(div);
    stor.splice(index, 1);
    localStorage.setItem("mytext", JSON.stringify(stor));
    list.innerHTML = "";
    stor.forEach((item, idx) => addItemToPage(item, idx));
});

div.appendChild(btnRemove);
list.appendChild(div);
}

stor.forEach((item, idx) => addItemToPage(item, idx));

btn.addEventListener('click', function () {
  let value = input.value.trim();
  if (value === "") return;

  stor.push(value);
  localStorage.setItem("mytext", JSON.stringify(stor));

  list.innerHTML = "";
  stor.forEach((item, idx) => addItemToPage(item, idx));


  list.style.visibility="visible"


  input.value = "";
});

