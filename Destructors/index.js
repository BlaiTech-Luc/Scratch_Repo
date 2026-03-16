
//Destructors = A method that is used to extract values from arrays and objects.

//   [] = use inthe case of arrays
//   {} = use inthe case of extracting objects.

  //method one.
 /*let a = 1;
let b = 2;

 [a, b] = [b, a];
 console.log(a, b);
 */

 // method two.
/*
   const colors = ["red", "green", "blue", "white", "black"];
   
   [colors[0], colors[4]] = [colors[4], colors[0]];
    [colors[2], colors[3]] = [colors[3], colors[2]];
   console.log(colors);

  */

   //method three. Still dealing with arrays.

  /*   const colors = ["red", "green", "blue", "white", "black"];
   const  [firstColor, secondColor, thirdColor, ...extraColors] = colors ;
     console.log(firstColor);
     console.log(secondColor);
     console.log(extraColors);
     console.log(thirdColor);

     */

     //Now let us try to apply destructors using objects.

     //method four

const person1 = {
        firstName: "Blaise",
        lastName:  "Mughe",
        age: 19,
        occupation : "Student"
}

const {firstName, lastName, age , occupation} = person1;

console.log("name: ");
console.log(age);
console.log(occupation);