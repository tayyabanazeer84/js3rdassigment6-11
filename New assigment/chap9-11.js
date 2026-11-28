/////////.....Q1.. 

//var city = prompt("enter your city name");
//if (city ===  "lahore"){
    //alert("welcome to the city of IQBAL");
//}


//////.......Q2...input gender......

//var gender = prompt("input your gender");
//if(gender === "male"){
    //alert("Good Morning sir!");
//} else if (gender === "female"){
    //alert("Good Morning ma'am")
//}

////////////.........Q3.....
//var color = prompt("enter your traffic signal color");
//if(color === "red"){
    //alert("must stop");
//}else if (color === "yellow"){
    //alert("Ready to move");
//}else if (color === "green"){
    //alert("Move Now");
//}

//////////..........Q4.....remaining fuel
//var fuel = +prompt("enter remianing fuel in liters");
//if (fuel <0.25){
    //alert("please refill the fuel in your car");
//}

////////////....Q5......
//(a)
//var a = 4;
//if(++a === 5){
    //alert("given condition for variable a is true");
//}
//b
//var b = 82;
//if(b++ === 83){
    //alert("given condition for variable b is true");
//}.......////alert show nhi hoga
///c..
//var c = 12;

//if (c++ === 13) {
    //alert("condition 1 is true");
//}

//if (c === 13) {
    //alert("condition 2 is true");
//}

//if (++c < 14) {
    //alert("condition 3 is true");
//}

//if (c === 14) {
    //alert("condition 4 is true");
//}
////////d....
//var materialCost = 20000;
//var laborCost = 2000;

//var totalCost = materialCost + laborCost;

//if (totalCost === laborCost + materialCost) {
    //alert("The cost equals");
//}
//........e.....
//if (true) {
    //alert("True");
//}

//if (false) {
    //alert("False");
//}
///////.....f..
//if ("car" < "cat") {
    //alert("car is smaller than cat");
//}
////////.......Q6...
//var sub1 = +prompt("Enter English marks");
//var sub2 = +prompt("Enter Maths marks");
//var sub3 = +prompt("Enter Computer marks");

//var totalMarks = 300;

//var obtainedMarks = sub1 + sub2 + sub3;

//var percentage = (obtainedMarks / totalMarks) * 100;

//var grade;
//var remarks;

//if (percentage >= 80) {
    //grade = "A-one";
    //remarks = "Excellent";
//}
//else if (percentage >= 70) {
    //grade = "A";
    //remarks = "Good";
//}

//document.write("Total Marks: " + totalMarks + "<br>");
//document.write("Marks Obtained: " + obtainedMarks + "<br>");
//document.write("Percentage: " + percentage + "%<br>");
//document.write("Grade: " + grade + "<br>");
//document.write("Remarks: " + remarks);

//////////......Q7

//var secretNumber = 7;

//var guess = +prompt("Guess the secret number (1 to 10)");

//if (guess === secretNumber) {
    //alert("Bingo! Correct answer");
//}
//else if (guess + 1 === secretNumber) {
    //alert("Close enough to the correct answer");
//}
//else {
    //alert("Wrong answer");
//}
/////////...Q8..
var number = +prompt("Enter a number");

if (number % 3 === 0) {
    alert("Number is divisible by 3");
}

//////......Q9.......
var number = +prompt("Enter a number");

if (number % 2 === 0) {
    alert("Even Number");
}
else {
    alert("Odd Number");
}
//////......Q10

var temperature = +prompt("Enter temperature");

if (temperature > 40) {
    alert("It is too hot outside.");
}
else if (temperature > 30) {
    alert("The Weather today is Normal.");
}
else if (temperature > 20) {
    alert("Today's Weather is cool.");
}
else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}

//////////........Q11

var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");

var operator = prompt("Enter operation (+, -, *, /, %)");

if (operator === "+") {
    alert(num1 + num2);
}
else if (operator === "-") {
    alert(num1 - num2);
}
else if (operator === "*") {
    alert(num1 * num2);
}
else if (operator === "/") {
    alert(num1 / num2);
}
else if (operator === "%") {
    alert(num1 % num2);
}
else {
    alert("Invalid operator");
}