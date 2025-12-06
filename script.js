window.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    let newTask = document.querySelector(".addTask").value;
    console.log(newTask);
    if (newTask != "") {
      addTask();
    }
  }
});
function addTask() {
  let newTask = document.querySelector(".addTask").value;
  console.log(newTask);
  let list = document.createElement("li");
  list.className = "list-group-item";
  list.innerHTML = ` <input class="check form-check-input" type="checkbox" value="" id="checkDefault">
            <p class="listItem">${newTask}</p>
            <button class="btn edit"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="btn dlt"><i class="fa-solid fa-trash"></i></button>`;
  document.querySelector("ul").appendChild(list);
  document.querySelector(".addTask").value = "";

  //delete functionality
  document.querySelectorAll(".dlt").forEach((el) => {
    console.log("el", el);

    el.addEventListener("click", function (e) {
      let ask=prompt("Are you sure you want to delete this task? Type y/n to confirm.");
      if(ask=="y"||ask=="Y"){
        console.log(e.target);
      e.target.offsetParent?.remove();
      }
      
    });
  });

  //edit functionality
    document.querySelectorAll(".edit").forEach((el) => {
    console.log("el", el);

    el.addEventListener("click", function (e) {
      
        console.log(e.target);
      let editedTask=prompt("Edit your task:",e.target.offsetParent.children[1].innerText);
      if(editedTask!=null&&editedTask!=""){
        e.target.offsetParent.children[1].innerText=editedTask;
      }
  
      
    });
  });
  //checkbox functionality
  document.querySelectorAll(".check").forEach((el) => {
    el.addEventListener("click", function (e) {
      console.log(e.target.checked);
      
      console.log(e.target.offsetParent.children[1]);
      
      if(e.target.checked==true){
      e.target.offsetParent.children[1].classList.add("strike");
      e.target.offsetParent.children[1].classList.add("disabled");
      }else{
        e.target.offsetParent.children[1].classList.remove("strike");
        e.target.offsetParent.children[1].classList.remove("disabled");
      }
    });
  });
}
document.querySelector(".addButton").addEventListener("click", function (e) {
  addTask();
});
