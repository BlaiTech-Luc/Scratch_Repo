//manipulatyion of javasccript to help convert temperature from and to different units

  const inputNumb = document.getElementById("numb");
  let outPutResult =  document.getElementById("result");
  const userChoice_1 = document.getElementById("option_1")
  const userChoice_2 = document.getElementById("option_2")
   
  let choice;


//function declaration to convert from census to fahrenheight
     

 function censusToFah_Kal(){
    let number = Number(inputNumb.value);
    //formula
    if(userChoice_2.checked){
        let calResult = Math.pow((((9 / 5) * number) - 32), 1);
          outPutResult.textContent = calResult;
    }
    else if(userChoice_1.checked){
         calResult = number + 273;
         outPutResult.textContent = calResult;
    }

    else{
      outPutResult.textContent = "Choose a unit of convertion!"
    }

    
      
 }

 function  revert(){
        outPutResult.textContent = "";
        inputNumb.textContent = "";
    }
    