// ==========================
// Task Manager App
// ==========================


// ==========================
// Elements
// ==========================


const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");


const searchInput = document.getElementById("searchInput");

const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

const taskList = document.getElementById("taskList");


const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");





// ==========================
// Tasks Storage
// ==========================


let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];





// Load Tasks

renderTasks();






// Add Task

addBtn.addEventListener(
    "click",
    addTask
);





function addTask(){


    let title =
    taskTitle.value.trim();



    if(title===""){


        alert(
            "Please enter task title"
        );


        return;


    }





    let task = {


        id:Date.now(),

        title:title,

        description:
        taskDescription.value.trim(),

        category:
        taskCategory.value,

        priority:
        taskPriority.value,

        date:
        taskDate.value,

        time:
        taskTime.value,

        completed:false


    };





    tasks.push(task);



    saveTasks();


    renderTasks();


    clearForm();



}







// Clear Form


function clearForm(){


    taskTitle.value="";

    taskDescription.value="";

    taskDate.value="";

    taskTime.value="";


}







// Render Tasks


function renderTasks(){


    if(!taskList) return;


    taskList.innerHTML="";



    tasks.forEach(task=>{


        let li =
        document.createElement("li");



        li.className =
        "task-item";



        if(task.completed){

            li.classList.add(
                "completed"
            );

        }






        li.innerHTML = `


        <h2>
        ${task.title}
        </h2>



        <p>
        ${task.description || "No description"}
        </p>




        <div class="info">


        <span class="badge">
        ${task.category}
        </span>



        <span class="badge">
        ${task.priority}
        </span>



        <span class="badge">
        📅 ${task.date || "No Date"}
        </span>



        <span class="badge">
        ⏰ ${task.time || "No Time"}
        </span>



        </div>





        <div class="buttons">


        <button class="edit-btn"
        onclick="editTask(${task.id})">

        ✏️ Edit

        </button>




        <button class="complete-btn"
        onclick="completeTask(${task.id})">

        ${
        task.completed
        ?
        "Undo"
        :
        "Complete"
        }

        </button>




        <button class="delete-btn"
        onclick="deleteTask(${task.id})">

        🗑 Delete

        </button>



        </div>


        `;



        taskList.appendChild(li);



    });



    updateStats();


}







// Edit Task


function editTask(id){


    let task =
    tasks.find(
        item=>item.id===id
    );



    if(!task) return;




    let title =
    prompt(
        "Edit title",
        task.title
    );



    if(title!==null){

        task.title =
        title.trim();

    }




    let description =
    prompt(
        "Edit description",
        task.description
    );



    if(description!==null){

        task.description =
        description;

    }




    saveTasks();


    renderTasks();



}






// Complete Task


function completeTask(id){


    tasks =
    tasks.map(task=>{


        if(task.id===id){


            task.completed =
            !task.completed;


        }


        return task;


    });



    saveTasks();


    renderTasks();


}






// Delete Task


function deleteTask(id){



    if(
        confirm("Delete this task?")
    ){


        tasks =
        tasks.filter(
            task=>task.id!==id
        );



        saveTasks();


        renderTasks();


    }


}







// Search Tasks


if(searchInput){


searchInput.addEventListener(
"input",
function(){


let value =
searchInput.value.toLowerCase();



document
.querySelectorAll(".task-item")
.forEach(item=>{


let text =
item.innerText.toLowerCase();



item.style.display =
text.includes(value)
?
"block"
:
"none";



});


});


}







// Save Tasks


function saveTasks(){


    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


}







// Statistics


function updateStats(){


    if(totalTasks){


    totalTasks.innerText =
    tasks.length;


    completedTasks.innerText =
    tasks.filter(
        task=>task.completed
    ).length;



    pendingTasks.innerText =
    tasks.filter(
        task=>!task.completed
    ).length;


    }


}







// Clear All


if(clearBtn){


clearBtn.addEventListener(
"click",
function(){



if(confirm("Delete all tasks?")){


    tasks=[];


    saveTasks();


    renderTasks();


}



});


}


// ==========================
// Dark / Light Theme
// ==========================


const themeBtn =
document.getElementById("themeBtn");



if(themeBtn){


if(
localStorage.getItem("theme")==="dark"
){


document.body.classList.add("dark");

themeBtn.innerHTML="☀️";


}



themeBtn.addEventListener(
"click",
function(){


document.body.classList.toggle("dark");



if(
document.body.classList.contains("dark")
){


localStorage.setItem(
"theme",
"dark"
);


themeBtn.innerHTML="☀️";


}

else{


localStorage.setItem(
"theme",
"light"
);


themeBtn.innerHTML="🌙";


}



});


}







// ==========================
// File System
// ==========================


const newFileBtn =
document.getElementById("newFileBtn");


const fileModal =
document.getElementById("fileModal");


const closeFileModal =
document.getElementById("closeFileModal");


const createFile =
document.getElementById("createFile");


const fileName =
document.getElementById("fileName");


const fileContent =
document.getElementById("fileContent");


const fileList =
document.getElementById("fileList");


const fileSearch =
document.getElementById("fileSearch");







// Get Files


let files =
JSON.parse(
localStorage.getItem("files")
) || [];







// Fix Old Files Format


files = files.map(file=>{


if(typeof file === "string"){


return {

id:Date.now(),

name:file,

content:""


};


}


return file;


});





saveFiles();







// Open Modal


if(newFileBtn){


newFileBtn.addEventListener(
"click",
()=>{


fileModal.style.display="flex";


});


}







// Close Modal


if(closeFileModal){


closeFileModal.addEventListener(
"click",
()=>{


fileModal.style.display="none";


});


}






// Create File


if(createFile){


createFile.addEventListener(
"click",
function(){



let name =
fileName.value.trim();



if(name===""){


alert(
"Enter file name"
);


return;


}




let newFile={


id:Date.now(),


name:name,


content:
fileContent.value



};




files.push(newFile);



saveFiles();



showFiles();



fileModal.style.display="none";



fileName.value="";

fileContent.value="";



});


}








// Show Files


function showFiles(){



if(!fileList) return;



fileList.innerHTML="";




files.forEach(
(file,index)=>{


fileList.innerHTML += `



<div class="file-card">


<span>
📄 ${file.name}
</span>




<div>


<button onclick="openFile(${index})">

📝 Open

</button>



<button onclick="renameFile(${index})">

✏️ Rename

</button>



<button onclick="deleteFile(${index})">

🗑 Delete

</button>



</div>



</div>



`;



});



}









// Open File


function openFile(index){

    localStorage.setItem(
        "openFileIndex",
        index
    );

    window.location.href = "./text-editor.html";

}
// Rename File


function renameFile(index){



let newName =
prompt(
"Enter new file name",
files[index].name
);



if(newName){


files[index].name =
newName.trim();


saveFiles();


showFiles();


}



}








// Delete File


function deleteFile(index){


if(
confirm("Delete this file?")
){


files.splice(
index,
1
);


saveFiles();


showFiles();


}



}








// Save Files


function saveFiles(){


localStorage.setItem(
"files",
JSON.stringify(files)
);


}








// File Search


if(fileSearch){


fileSearch.addEventListener(
"input",
function(){



let value =
fileSearch.value.toLowerCase();



document
.querySelectorAll(".file-card")
.forEach(card=>{


let text =
card.innerText.toLowerCase();



card.style.display =
text.includes(value)
?
"flex"
:
"none";



});


});


}






// Load Files


showFiles();






// ==========================
// Splash Screen
// ==========================

window.addEventListener("load", function () {

    const splashScreen = document.getElementById("splashScreen");

    const mainApp = document.getElementById("mainApp");

    setTimeout(function () {

        splashScreen.classList.add("hide");

        mainApp.style.display = "block";

    }, 2500);

    setTimeout(function () {

        splashScreen.style.display = "none";

    }, 3300);

});
