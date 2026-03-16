
 let allInput = funch() {
 
  fetch("http://www.pokemonapi.com")

  .then(response => {
    if(!response.ok){
      
     console.log("Resource not found");

    }
     return response
  })
  .then(data => console.log(data))
  .catch(console.error(error));

 const userInput = document.getElementById("myInput").value;

  console.log(userInput);


  }