console.log(document);//this prints out the DOM of the html file, it can be used as a tool box to analyse your website
console.dir(document);//this shows all the properties of the html file
console.dir(document.body);//this shows the relative properties of the html body
document.body.innerHTML = "<h1> Hello world! </h1> " ;//this shows the text on the main body of the html file, the <h1></h1> turns the text automatically into a heading
// document.body.innerHTML = "<button> Click Me!</button> " we also can add a button here as well
// however it is important to specify the order of what goes first, is it the hello world text or the button so we do this
document.body.innerHTML = document.body.innerHTML + "<button> Click me! </button>";

//it is also to implement style which comes from CSS into the website
document.body.style.color= 'blue';
document.body.style.backgroundColor= 'lightblue';
//variables are abstract storage location like boxes which is paired with a symbolic name that holds data
//variables must start with a letter, $ or _, therefore it must not contain anyspaces. It is also a must to avoid reserved keywords
const username= "tommy";

console.log(username);
//const are used to protect certain variables from ever being changed, these are mostly used for mathematical concepts

//there are two types of data, one which is Primitive (which includes {String, Number, Boolean, Undefined and Null}) and Reference (which includes {Object, Array})

let name = "William Shakespeare";// the "object" after the variable declaration is known as a string, which is a common data type which is used, it is possible to use '', or evem `` as well

let age = 30; //This is the number data type, these are used in order to form calculation computations, if using strings, if we want to add numbers, such as '7', '4', it will combine and produce '74' but if without a string, it will come out as 11 instead.

let isLoggedIn= true //this is a Boolean and there are only two possibilities of this, either it could be false or true

console.log(age>20) //this is a comparison in which the javascript will output a console determining if the value of the variable fits with the comparison or not

//operators are symbols that tells the computer to perform a specifiic action on values or variables as see in the above command, the operater is '>'
// there are three types of operators, binary (which involves the +, -, * or > commands), Unary (such as increment (++), decrement(--), NOT (!) and (-)) these only control the operation by one single operand

// ther are also 4 main operator categories, Assignment Operators, Arithmetic Operators, Comparison Operators and Logical Operators

let a= 15;
let b = 30;
console.log(a + b); //this is an example of an Arithmetic operator where two stores variables are operated on and calculated using arithmetry.
// using % is also a form of arithmetic modulator which essentially codes for the first variable to be divided out by the second only to have the remainder of that division be spit out instead, so e.g if 10 % 2 then = 0 but if 10 % 3 then = 1
// it is also doable to express powers such as this code

console.log(4**3); //adding double ** will signifiy the next number as a power so it will come out as 64 in the console

//comparison operators allow us to compare two values against each other to spit out a Boolean 

//e.g 
let x = 5;
console.log(x>7); //therefore it returns to false
//therefore this type of operation can be used to run authenticators
const password= '2005bruddahboi'//this is an example of a stored password variable
console.log(password == 'icancrackthispasswordwatchme');//therefore if the user input places some other data besides the actual password, then it returns as so
//it is also possible to compare types of data against each other, e.g would be 5 == '5', it would return true as both the values in them are equal, this == means normal equality, but if we use === we actually use strict equality which if applied to 5 === '5' then it would return false as the latter data is a string and not a number

//if statements are one of the most fundamental conditional codes as they give programs to respond and adapt to the data inputted in them

//example, lets take the x 
if(x < 10){
    console.log('bruh it IS less than 10 wdym') //then the output will not be just a boolean but a simple log statement giving feedback to the user from the console

}

//else statments are also used to provide context when the entered variable does not not coincide with the condition of the if statement. 
// else if statments are also used to check more than one variable. When one if statement is not satisfied, it will run the other else if statement, but it it does get satisfied in the start, the latter else if statments are skipped entirely, saving up on processing power. else blocks can be provided if all the else if statments become false 

// loops are used to repeat codes without repeating them multiple times, the most common ones are for and while loops

//while loops are essentially a loop that will continue satisfying a condition until it becomes false
//e.g
let counter = 0
while(counter< 10){  //this basically runs a code checking if 0 is less than 10, 
    console.log(counter); //this is the console output showing that the above condition is true, but as there is is always true, it is an endless loop
    counter++;//this is an increment of the counter variable, therefore at the first loop 0 gets added to 1, then in the second, to two and it repeats until it reaches 10 in which it stops as it returns as false
};

//for variables are different as the help establish a variable and then it performs a loop where it only stops if it becomes false and a third condition where it shows a change in the variable
for (i=10; i<20; i++){console.log(i);
}
//for loops are useful in counting tasks to a specific number but while loops are used only if you do not know how many times you need to counnt before the condition becomes false

//functions are used to create resuable codes that can be used to perform certain actions

function sayHello(){ //this is a function declaration
    console.log("Hello there!")

}
sayHello();
//therefore when you copy and paste this alot of times, it will output the same thing and if there is a change needed, you can just go back to the function declaration and change it
//another way of augmenting the function is by assigning parameters and arguments

let user='Amila'

function greeting(name){ //the name is the parameter that we can set to add to the function and have it automatically print out the name that we want in the next line after which is the argument
    console.log("Hello, "+name)
};
greeting(user); //this is the argument, as you can see here, user is a variable that we had declared and we can now place it as an argumentative variable, it is also possible to place a string here as well instead of an assigned variable
