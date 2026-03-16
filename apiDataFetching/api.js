

/*async 
  let userInput fechData(){
    
  }

*/

//BroCode make me understand that all API's are implemented usin the fetch function. 

//So now, it is time to discover the hidden secret behind coding down api's in javascript.

  fetch("https://pokeapi.co/api/v2/pokemon/pickachu")
   .then( response => {

     if(!response.ok){
        throw new Error("Could not retrieve your request.")
      }
       return response.json();
    }
   )
    .then( data => console.log(data))
    .catch(error => console.error(error));
   

   ////Brocode now says that let's learn the async method.
     
  /* fetchData();
   async  fetchData(){
   
    try(){
       
      const  response = wait fetch("http://127.0.0.1:5501/apiDataFetching/api.html");

      if(!response.ok){
         const display = console.log("Unable to fetch resource.")
      }
      

    }

    catch(){
      console.error(error);
    }

   }*/

    