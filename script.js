const inputbox = document.getElementById("input-box");
const xlist = document.getElementById("list");

/*fontion pour l'ajout des tâches */
function AddTask(){
    if(inputbox.value === ''){
        alert("You have not written your task!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputbox.value;
        xlist.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputbox.value = "";
    saveData();
}

/*Marquer une tâche comme accomplie, ou la supprimer */
xlist.addEventListener("click",function(x){
    if(x.target.tagName === "LI"){
        x.target.classList.toggle("done");
        saveData();
    }
    else if(x.target.tagName === "SPAN"){
        x.target.parentElement.remove();
        saveData();
    }
}, false);

/*fonctions pour l'enregistrement des données */
/*1*/function saveData(){
    localStorage.setItem("data", xlist.innerHTML);
}
/*2*/function showTasks(){
    xlist.innerHTML = localStorage.getItem("data");
}

showTasks();