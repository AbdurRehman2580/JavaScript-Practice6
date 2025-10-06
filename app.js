// Fuction

// 1)

function date() {
  var date = new Date();
  console.log(date);
}
date();

// 2)

function cont() {
  var firstName = prompt("Enter Your First Name");
  var LastName = prompt("Enter Your Last Name");
  var FullName = firstName + " " + LastName;
  console.log(FullName);
}
cont();

// 3)

function input() {
  num1 = +prompt("Enter Your First Number");
  num2 = +prompt("Enter Your Second Number");
  num = num1 + num2;
  return num;
}
console.log(input());

// 4)

function input(num1, operator, num2) {
  var Result;
  if (operator === "+") {
    Result = num1 + num2;
    console.log(num1 + num2);
  } else if (operator === "-") {
    Result = num1 - num2;
    console.log(num1 - num2);
  } else if (operator === "*") {
    Result = num1 * num2;
    console.log(num1 * num2);
  } else if (operator === "/") {
    Result = num1 / num2;
    console.log(num1 / num2);
  } else {
    console.log("Invalid Operator");
  }
  return Result;
}
var FinalResult = input(
  +prompt("Enter First Number"),
  prompt("Enter operator (+,-,*,/)"),
  +prompt("Enter Second Number")
);
console.log(FinalResult);

// 5)

function add(b, c) {
  var a = b + c;
  console.log(a);
}
add(54, 45);

// 6)

function factorial(n) {
  var result = 1;
  for (var i = 1; i <= n; i++) {
    result *= i;
    document.write(`${i}= ${result} <br>`);
  }
  return result;
}
console.log(factorial(10));

// 7)

function add(a, b) {
  var a;
  var b;
  for (var i = a; i <= b; i++) {
    document.write(i, "<br>");
  }
}
add(
  +prompt("Enter Counting First Number"),
  +prompt("Enter Counting Last Number")
);
// 8)

function calculateHypotenuse(base, perpendicular) {
  function square(num) {
    return num * num;
  }
  return Math.sqrt(square(base) + square(perpendicular));
}
console.log(calculateHypotenuse(3, 4));

// 9)

function rectangle(width, height) {
  area = width * height;
  return area;
}
height = 20;
console.log(rectangle(5, height));

// 10)

function Palindrome() {
  var a = "madam";
  var len = a.length;
  var reverse = "";
  for (var i = len - 1; i >= 0; i--) {
    reverse = reverse + a[i];
  }
  if (reverse === a) {
    console.log("This is a Palindrome word");
  } else {
    console.log("This is not a Palindrome word");
  }
}
Palindrome();

// 11)

function Capital() {
  var word = ["the", "quick", "brown", "fox"];
  var capsma =
    word[0].slice(0, 1).toUpperCase() + word[0].slice(1, 4).toLowerCase();
  var capsma1 =
    word[1].slice(0, 1).toUpperCase() + word[1].slice(1, 6).toLowerCase();
  var capsma2 =
    word[2].slice(0, 1).toUpperCase() + word[2].slice(1, 6).toLowerCase();
  var capsma3 =
    word[3].slice(0, 1).toUpperCase() + word[3].slice(1, 4).toLowerCase();
  var Capitalize = capsma + " " + capsma1 + " " + capsma2 + " " + capsma3;
  console.log(Capitalize);
}
Capital();

// 12)

function long() {
  var word = "Web Development Tutorial";
  var lon = word.split(" ");
  //   var longest = "";
  //   for (var i = 0; i < lon.length; i++) {
  //     if (lon[i].length > longest.length) {
  //       longest = lon[i];
  //     }
  //   }
  //   return longest;
  console.log(lon[1]);
}
long();

// 13)

function Countletter(str, letter) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    if (str[i] === letter) {
      count++;
    }
  }
  return count;
}
var result = Countletter("JSResourceS.com", "o");
console.log(result);

// 14)

function calcCircumference(radius) {
  var circumference = 2 * Math.PI * radius;
  console.log("The Circumference is " + circumference);
}

function calcArea(radius) {
  var area = Math.PI * radius * radius;
  console.log("The area is " + area);
}

calcCircumference(5);
calcArea(5);

// FUNCTIONS, SWITCH STATEMENTS, WHILE… DOWHILE LOOPS

// 1)
function raised(a, b) {
  var c = a ** b;
  console.log(c);
}
raised(3, 4);

// 2)
function leapyear(year) {
  if (year % 400 === 0) {
    console.log(true);
  } else if (year % 100 === 0) {
    console.log(false);
  } else if (year % 4 === 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
leapyear(2012);
leapyear(2016);
leapyear(2020);

// 3)
function Semiperimeter(a, b, c) {
  return (a + b + c) / 2;
}

function area(a, b, c) {
  var S = Semiperimeter(a, b, c);
  var Sarea = Math.sqrt(S * (S - a) * (S - b) * (S - c));
  return Sarea;
}
var a = 5;
var b = 6;
var c = 7;
var area = area(a, b, c);
console.log(area.toFixed(2));

// 4)

function average(a, b, c) {
  var aver = (a + b + c) / 3;
  return aver;
}
function percentage(a, b, c) {
  var totalMarks = a + b + c;
  var Obtained = 300;
  return (totalMarks / Obtained) * 100;
}
function main(a, b, c) {
  var ave = average(a, b, c);
  var per = percentage(a, b, c);
  console.log(`Marks: ${a} ${b} ${c}`);
  console.log(`Average: ${ave.toFixed(2)}`);
  console.log(`Percentage: ${per.toFixed(2)}%`);
}
main(80, 90, 65);

// 5)
function Custom(str, char) {
  for (var i = 0; i < str.length; i++) {
    if (str[i] === char) {
      console.log(i);
    }
  }
}
Custom("hello", "o");
Custom("hello", "e");
Custom("hello", "z");

// 6)
function remove(sentence) {
  var result = "";
  var vowels = "aeiouAEIOU";
  for (var i = 0; i < sentence.length; i++) {
    if (!vowels.includes(sentence[i])) {
      result += sentence[i];
    }
  }
  return result;
}
var sentence = "This Is A Sentence";
var NewSentence = remove(sentence);
console.log(sentence);
console.log(NewSentence);

// 7)

function vowels(sentence) {
  var result = 0;
  for (var i = 0; i < sentence.length - 1; i++) {
    var first = sentence[i].toLowerCase();
    var Second = sentence[i + 1].toLowerCase();
    switch (first) {
      case "a":
      case "e":
      case "i":
      case "o":
      case "u":
        switch (Second) {
          case "a":
          case "e":
          case "i":
          case "o":
          case "u":
            result++;
            break;
        }
        break;
    }
  }
  return result;
}
var sentence = "Pleases read this application and give me gratuity";
var count = vowels(sentence);
console.log(count);

// 8)
function meters(km) {
  var meter = km * 1000;
  return meter;
}
function feets(km) {
  var feet = km * 3280.84;
  return feet;
}
function inches(km) {
  var inche = km * 39370.1;
  return inche;
}
function centimeters(km) {
  var centimeter = km * 100000;
  return centimeter;
}
function main(km) {
  console.log(km);
  console.log(meters(km));
  console.log(feets(km));
  console.log(inches(km));
  console.log(centimeters(km));
}
var distance = 5;

main(distance);

// 9)
function workers(hours) {
  if (hours > 40) {
    var overtimeHours = hours - 40;
    var overtimePay = overtimeHours * 12;
    console.log(hours);
    console.log(overtimeHours);
    console.log(overtimePay);
  } else {
    console.log("No OverTime Hours No Pay");
  }
}
var hours = +prompt("Enter Total Hours Worked");
workers(hours);

// 10)
function Notes(input) {
  var amount = input * 100;
  var hunderedNotes = Math.floor(amount / 100);
  amount = amount % 100;
  var FiftyNotes = Math.floor(amount / 50);
  amount = amount % 50;
  var TenNotes = Math.floor(amount / 10);
  console.log(hunderedNotes);
  console.log(FiftyNotes);
  console.log(TenNotes);
}
var input = prompt("Enter Amount To Withdraw");
Notes(input);

// Events

// 1) 2)

// 3)

function deletes() {
  var trelement = document.getElementById("tr");
  trelement.style.display = "none";
}
function deletes1() {
  var tr1element = document.getElementById("tr1");
  tr1element.style.display = "none";
}
function deletes2() {
  var tr2element = document.getElementById("tr2");
  tr2element.style.display = "none";
}
function deletes3() {
  var tr3element = document.getElementById("tr3");
  tr3element.style.display = "none";
}

// 4)

// 5)

var count = 0;
function increase() {
  count++;
  document.getElementById("counter").innerText = count;
}
function decrease() {
  count--;
  document.getElementById("counter").innerText = count;
}
