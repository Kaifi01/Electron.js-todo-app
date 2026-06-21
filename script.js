

let tasks=JSON.parse(sessionStorage.getItem("tasks")) || [];
let editIndex = -1;
let taskinput=document.getElementById("taskinput");
let button=document.getElementById("addBtn");
let list=document.getElementById("list");
function saveTasks() {
  sessionStorage.setItem("tasks", JSON.stringify(tasks));
}
button.addEventListener("click",()=>{
    const value=taskinput.value.trim();
    if (!value) return;
   if (editIndex !==-1) {
    tasks[editIndex] = value;
        editIndex = -1;
        button.innerText = "Add";
   }else{
    tasks.push(value)
   }
   taskinput.value=""
   saveTasks();
   render();
})

function render(){
    list.innerHTML="";
     tasks.forEach((task,index)=>{
        const li=document.createElement("li");
        li.innerHTML=`
    <span> ${task}</span>
    <button onclick="editbutton(${index})" >Edit </button>
     <button onclick="deletebutton(${index})">Delete </button>
    `
   list.appendChild(li)
     })
       
}
function editbutton(index){
   taskinput.value = tasks[index];  
    editIndex = index;   
          
    button.innerText = "Update"; 
     
 
}

function deletebutton(index){
    tasks.splice(index,1);
    saveTasks()
    render()
}