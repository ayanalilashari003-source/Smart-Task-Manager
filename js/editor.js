// ==========================
// Text Editor System
// ==========================


const editorTitle = document.getElementById("editorTitle");

const editorArea = document.getElementById("editorArea");

const saveEditor = document.getElementById("saveEditor");




// Get Files

let files = JSON.parse(
    localStorage.getItem("files")
) || [];




// Get Open File Index

let index = localStorage.getItem("openFileIndex");





if(index !== null && files[index]){


    let file = files[index];


    editorTitle.value = file.name || "";

    editorArea.value = file.content || "";


}

else{


    alert("File not found ❌");


}





// Save File

if(saveEditor){


saveEditor.addEventListener(
"click",
function(){



if(index === null || !files[index]){

    return;

}





files[index].name =
editorTitle.value;



files[index].content =
editorArea.value;




localStorage.setItem(
    "files",
    JSON.stringify(files)
);



alert(
"File Saved Successfully ✅"
);



});

}







// Auto Save Every 5 Seconds


setInterval(
function(){



if(index !== null && files[index]){



files[index].name =
editorTitle.value;



files[index].content =
editorArea.value;



localStorage.setItem(
"files",
JSON.stringify(files)
);



}



},
5000
);