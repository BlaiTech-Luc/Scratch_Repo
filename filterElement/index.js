  // .filter method = creates a new array by bfiltering out elements.

   //Now let's dive deep into the concept of using .filter

  /*
    Manipulating numerals 
   
  let numbers = [ 1, 2, 3, 4, 5, 6, 8, 10, 7];
   let even = numbers.filter(isEven); 
     let odd = numbers.filter(isOdd); 
  

     console.log(even);
     console.log(odd);

   function isEven(element){
          return element % 2 === 0;
   }

   function isOdd(element){
          return element % 2 !== 0;
   }
   */

   //manipulation of text based words
   let words = ["apple", "banana", "grape", "avocado", "kiwi", "apple"];

      let returnNumber1 = words.filter(greaterElements);
      let returnNumber2 = words.filter(lesserElements);
       console.log(returnNumber1);
       console.log(returnNumber2);
       
    function greaterElements(element){
        return element.length <= 4;
    }

        
    function lesserElements(element){
        return element.length > 4;
    }
    






   