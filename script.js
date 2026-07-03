function accessById(){
    let element=document.getElementById("message");

    element.innerHTML="Accessed using getElementById()";
    element.style.backgroundColor="#dbeafe";
    element.style.color="blue";
    element.style.fontWeight="bold";
    element.style.fontFamily = '"Century Gothic", sans-serif'; 
}

function accessByClass(){
    let elements=document.getElementsByClassName("dom-example");

    elements[1].innerHTML="Accessed using getElementsByClassName()";
    elements[1].style.backgroundColor="#ffe4e6";
    elements[1].style.color="red";
    elements[1].style.fontWeight="bold";
    elements[1].style.fontFamily = '"Century Gothic", sans-serif';
}

function accessByTag(){
    let tags=document.getElementsByTagName("p");

    tags[2].innerHTML="Accessed using getElementsByTagName()";
    tags[2].style.backgroundColor="#f3e8ff";
    tags[2].style.color="purple";
    tags[2].style.fontWeight="bold";
    tags[2].style.fontSize="22px";
    tags[2].style.fontFamily = '"Century Gothic", sans-serif';
}

function accessByName(){
    let named=document.getElementsByName("special");

    named[0].innerHTML="Accessed using getElementsByName()";
    named[0].style.backgroundColor="#dcfce7";
    named[0].style.color="green";
    named[0].style.fontStyle="italic";
    named[0].style.fontWeight="bold";
    named[0].style.fontFamily = '"Century Gothic", sans-serif';
}

function resetDemo(){
    location.reload();
}