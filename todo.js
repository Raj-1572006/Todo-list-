let input=document.querySelector("input");
let btn=document.querySelector("button");
let ul=document.querySelector("ul");
btn.addEventListener("click",()=>{
    // taking value in input box 
    let item=document.createElement("li");
    item.innerText=input.value;
    // add a delete button with each task
    let delbtn=document.createElement("button"); // create a del button
    delbtn.innerText="delete"; // on button delete is written.
    delbtn.classList.add("delete");
    // console.log("delete button added: ",delbtn);
    item.appendChild(delbtn);
    // adding element in list and make the input box empty
    ul.appendChild(item);
    input.value="";
});
    ul.addEventListener("click",(e)=>{
        if(e.target.classList.contains("delete")){
            e.target.parentElement.remove();
            console.log("Element remved");
        }

    });