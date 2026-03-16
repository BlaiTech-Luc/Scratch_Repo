

const myButoon = document.getElementById("myButoon");
const myImg = document.getElementById("myImg");

myButoon.addEventListener("click", event => {

if(myImg.style.visibility === "hidden"){
    myImg.style.visibility == "visible";
    myButoon.textContent = "Hide";
}
else {
   myImg.style.visibility = "hidden";
   myButoon.textContent = "Show";
}
});