 let items = [];

 const itemDiv =  document.getElementById('items')  // we accesse the div element so we can use it later for display items
 const inputElelemnt = document.getElementById('textInput')
 const storageKey = "items";

 
 function loadItems (){
   const oldItems = localStorage.getItem(storageKey)
   if(oldItems)items = JSON.parse(oldItems);
   renderItems();
 }


 function renderItems(){
      itemDiv.innerHTML = null;

      for(const [idx, item] of Object.entries(items)){
        const container = document.createElement('div') // this to create a div inside our div to store the button and the text'p'
        container.classList.add('todo-item')


        const text = document.createElement("p")
        text.textContent = item;
        text.id = 'text-id'

        const button = document.createElement('button')
        button.textContent = "Delete"
        button.onclick = () => removeItem(idx);
        button.id = 'button-id';


        container.appendChild(text)
        container.appendChild(button)
        itemDiv.appendChild(container);




    } // we will loop through the items to get key and value of items no matter how many items are there 
 }

 function saveItems(){
   const stringItems = JSON.stringify(items);
   localStorage.setItem(storageKey, stringItems)
 }

 function addItems(){
    const inputValue = inputElelemnt.value;
    if(!inputValue){
      alert('add a valid syntax')
      return TypeError;
    }

    items.push(inputValue); // this to add value input to the array 
    inputElelemnt.value = "";
    renderItems(); 
    saveItems();



 }

function removeItem(idx){
   items.splice(idx, 1);
   renderItems();
   saveItems();
}

document.addEventListener('DOMContentLoaded', loadItems)


