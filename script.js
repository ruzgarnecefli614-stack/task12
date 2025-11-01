let addBtn = document.querySelector(".addBtn")
let input = document.querySelector("input")
let list = document.querySelector("list")

let arr = JSON.parse(localStorage.getItem("arr")) || [];

addBtn.addEventListener("click",()=>{
    arr.push(input.value);
    input.value = ""
    localStorage.setItem("arr", JSON.stringify(arr));
    console.log(arr);
})


function display() {
arr.forEach((v) => {
let p = document.createElement("p");
let li = createElement("li")
let div = createElement("div")
let span1 = createElement("span")
let span2 = createElement("span")
let span3 = createElement("span")
    
p.innerHTML = v;
span1.innerHTML = `<i class="fa-solid fa-check"></i>`
span2.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`
span3.innerHTML = `<i class="fa-solid fa-trash"></i>`

div.append(span1, span2, span3);

li.append(p, div)
list.append(li)
});
}



display()