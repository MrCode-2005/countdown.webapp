let countEl=document.getElementById("count-el")

let saveEl = document.getElementById("save-el")

let count = 0
function increment(){
   count++
   countEl.textContent = count
}
function save(){
   let save_counter = `${count} - `
   saveEl.textContent += save_counter
   count = 0
   countEl.textContent = count 
}
