const userAge = document.getElementById("userAge");
const submitButton = document.getElementById("submitButton");
const displayResults =document.getElementById("displayResults");
let age;

submitButton.onclick = function(){
    age = Number(userAge.value);
    if(age < 12){
        displayResults.textContent = 'You are still a baby and is not allowed to own a license.';
    }
      if(age = 12){
          displayResults.textContent = 'You are now grown up and allowed to own a license.';
      }
    else{
        displayResults.textContent = 'You are now grown up and allowed to own a license.';
    }
}
