/* console.log("Hello world!"); */

let formID = document.getElementById("addFormID");
let nameAdd = document.getElementById("namnAdd");
let phoneAdd = document.getElementById("phoneAdd");
let kontaktArr = document.getElementsByClassName("kontaktArr");
let lifriends = document.getElementById("friends");
let friendList = document.getElementsByClassName("friendList");
let UlList = document.getElementById("listContainer");
let noValuMsg = document.createElement("p");
let editerror = document.createElement("p");
editerror.className="editerror";
let deleteAll = document.getElementById("delAll");
delAll.addEventListener("click", allDel);



function addFriend(e){
    e.preventDefault();
    
let liElement = document.createElement("li");
liElement.className="liElement";

let nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.name = "nameInput";
nameInput.value = nameAdd.value;
nameInput.classList.add ("toggleAble");
nameInput.setAttribute("id","nameInput");

let phoneInput = document.createElement("input");
phoneInput.type = "text";
phoneInput.name = "phoneInput";
phoneInput.value = phoneAdd.value;
phoneInput.classList.add ("toggleAble");
 
let delBTN = document.createElement("input");
delBTN.type="button";
delBTN.addEventListener("click", delFunction);
delBTN.value ="ta bort";

let editBTN = document.createElement("input");
editBTN.type="button";
editBTN.addEventListener("click", editFunction);
editBTN.value ="ändra";


nameInput.disabled = "true";
phoneInput.disabled = "true";

let friendconatiner = document.createElement("div");


friendconatiner.append( nameInput ,phoneInput,delBTN,editBTN);
liElement.append(friendconatiner);
listContainer.append(liElement);

formID.append(noValuMsg);
listContainer.append(editerror);

if (nameAdd.value == ""||phoneAdd.value == "") {
    noValuMsg.innerHTML = "vänligen fyll i alla fält";
    liElement.remove();


} else {
    noValuMsg.innerHTML = "";

}

function editFunction(e) {
    e.preventDefault();


    if (nameInput.value == ""||phoneInput.value == "") {

        editerror.innerHTML = "vänligen fyll i alla fält";
        editerror.style.color="red";

        return false;
    } else {
        editerror.innerHTML = "";
    }

   
    if (nameInput.disabled) {
        nameInput.disabled = false;
        editBTN.value="spara";
    }
    else {
        nameInput.disabled = true;
        editBTN.value="ändra";
    }

    if (phoneInput.disabled) {
        phoneInput.disabled = false;
    }
    else {
        phoneInput.disabled = true;
    }




};

}

    function delFunction(e) { 
        
        e.preventDefault();
        
        e.srcElement.parentNode.parentNode.remove();

};













function allDel(e){
    e.preventDefault();
    
    UlList.innerHTML="";
};








delAll.addEventListener("click", allDel);