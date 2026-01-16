let u=document.querySelector("input");
let v=document.querySelector("#addBtn");
let y=document.querySelector("ul");

   
    v.addEventListener("click",()=>{
        if(u.value.trim()===""){
            return;
        }
        
    let t=document.createElement("li");
    y.append(t);
    t.classList.add("todo-item")
    t.textContent=u.value;
    u.value="";
    let z=document.createElement("button");
    z.textContent="X";
    z.style.color="red";
    z.classList.add("delete-btn")
    t.append(z)
    z.onclick=()=>{
        t.remove();
    }

})












        

    
    

  





   








