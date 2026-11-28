//////////..........MATH EXPRESSIONS.........\\\\\\\\\\\\\\
//var a = 10; //....the value of "a" is 10
//document.write("The value of a is" + a);
//document.write("<br><hr>The value of ++a is" + (++a));
//document.write("<br>Now the value of a is"+ a);
//document.write("<br><br>The value of ++a is"+(++a));
//document.write("<br>Now the value if a is" +a);
//document.write("<br><br>The value of a++ is" + (a++));
//document.write("<br>Now the value of a is" + a);
//document.write("<br><br>The value of --a is" +(--a));
//document.write("<br>Now the value of a is"+a);
//document.write("<br><br>The value of --a is" + (--a));
//document.write("<br>Now the value of a is" + a);
//document.write("<br><br>The value of --a is" + (--a));
//document.write("<br>Now the valuen of --a is" +a);

/////Q2 ....

//var a = 2;
//var b = 1;
//document.write("The initial value of a is" + a);
//document.write("<br>The initial value of b is" + b);
//var result = --a - --b + ++b + b--;
//document.write("<br><br>value of --a is: 1");
//document.write("<br> The value of --a - --b :1");
//document.write("<br>The value of --a - --b + ++b:2");
//document.write("<br>Value of --a - --b + ++b + b--" + result);
//document.write("<br><br>Final value of a" + a);
//document.write("<br><br>The final value of b is" + b);
//document.write("final result is " + result);


//......Q3......
//var userName = prompt("enter your name");
//document.write("Hello "+ userName);

///......Q5...
//var num = prompt("enter your number");
//if (num === "" || num === null){
    num = 5
//} 
//for(var i = 1;  i<= 10; i++){
    //console.log(num + "x" + i + " = " + (num*i));
//}

//............Q6
var sub1 = prompt("enter first subject");
var sub1 = prompt("enter second subject");
var sub1 = prompt("enter third subject");

var totalmarks = 100;

var marks1 = Number(prompt("Enter first sub marks"));
var marks2 = Number(prompt("Enter second sub marks"));
var marks3 = Number(prompt("Enter third sub marks"));

var totalobtained = marks1 + marks2 + marks3;
var total = 100 * 3;
var percentage = (totalobtained / total) * 100;

document.write("<table border='1'>");

document.write("<tr><th>Subject</th><th>Total marks</th><th>Obtained marks</th><th>Percentage</th></tr>");

document.write("<tr><td>Subject 1</td><td>100</td><td>" + marks1 + "</td><td>" + marks1 + "%</td></tr>");

document.write("<tr><td>Subject 2</td><td>100</td><td>" + marks2 + "</td><td>" + marks2 + "%</td></tr>");

document.write("<tr><td>Subject 3</td><td>100</td><td>" + marks3 + "</td><td>" + marks3 + "%</td></tr>");

document.write("<tr><th>Total</th><th>" + total + "</th><th>" + totalobtained + "</th><th>" + percentage + "%</th></tr>");

document.write("</table>");
////.........END............//////////
///////..........الحمد اللہ...............///////////