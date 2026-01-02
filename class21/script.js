// 1

function power(a, b) {
  var result = 1;
  for (let h = 0; h < b; h++) {
    result *= a;
  }
  return result;
}


console.log(power(2, 5));

// 2

function leap(year) {
  if (year % 400 === 0) {
    return true;
  } else if (year % 4 === 0 && year % 100 !== 0) {
    return true;
  } else {
    return false;
  }
}
var year = 2023;
if (leap(year)) {
  console.log(year + " is a leap year");
} else {
  console.log(year + " is not a leap year");
}

// 3

function meter(a, b, c) {
  return (a + b + c) / 2
}
function area(a, b, c) {
  var S = meter(a, b, c)
  var area = Math.sqrt(S * (S - a) * (S - b) * (S - c))
  return area;
}
var a = 3;
var b = 4;
var c = 5;

console.log("Area of triangle:"+ " " + area(a, b, c));

// 4

function average(m1, m2, m3) {
  return (m1 + m2 + m3) / 3
}
function percentage(m1, m2, m3) {
  var total = m1 + m2 + m3;
  return (total / 300) * 100
}
function main() {
  var mark1 = 75;
  var mark2 = 80;
  var mark3 = 90;

  var a = average(mark1, mark2, mark3);
  var p = percentage(mark1, mark2, mark3);

  console.log("Average Marks:", a);
  console.log("Percentage:", p + "%");
}
main()

// 5

function customIndexOf(str, char) {
    for (let h = 0; h < str.length; h++) {
        if (str[h] === char) {
            return h
        }
    }
    return -1
}

console.log(customIndexOf("pakistan","t"))

// 6

function vowels(sentence){
  var result = ""
  for (let i = 0; i < sentence.length; i++){
    var char = sentence[i].toLowerCase()
    if(char !== "a" && char !== "e" && char !== "i" && char !== "o" && char !== "u"){
      result = result + sentence[i]
    }
  }
  return result
}

console.log(vowels("Hello World"))

// 7

function vowels(text){
  let count = 0
  text = text.toLowerCase()

  for(let i = 0; i < text.length - 1; i++){
    var first = text[i]
    var second = text[i + 1]

    switch(first){
      case 'a':
      case 'e':
      case 'i':
      case 'o':
      case 'u':
        switch(second){
          case 'a':
          case 'e':
          case 'i':
          case 'o':
          case 'u':
            count++
        }
    }
  }

  return count
}

console.log(vowels("Pleases read this application and give me gratuity"))

// 8

function meters(km){
    return km * 1000
}

function feet(km){
    return km * 3280.84
}

function inches(km){
    return km * 39370.1
}

function centimeters(km){
    return km * 100000
}

function conversions(km){
    console.log(km + " " + "km in meters:" + " " + meters(km))
    console.log(km + " " + "km in feet:" + " " + feet(km))
    console.log(km + " " + "km in inches:" + " " + inches(km))
    console.log(km + " " + "km in centimeters:" + " " + centimeters(km))
}
conversions(5)

// 9

var hours = parseInt(prompt("Enter total hours worked:"))
var over = 0

if(hours > 40){
    var over = hours - 40 * 12
}
console.log("Overtime pay = Rs." + " " + over)

// 10

var total = parseInt(prompt("Enter amount to withdraw (in hundreds):"))

var hun = Math.floor(total / 100)
total = total % 100

var fifty = Math.floor(total / 50)
total = total % 50

var ten = Math.floor(total / 10)

console.log("Number of Rs.100 notes:" + " " + hun)
console.log("Number of Rs.50 notes:" + " " + fifty)
console.log("Number of Rs.10 notes:" + " " + ten)

// 11

function show() {
  alert("Hello")
  }

// 12
  function message(text){
  alert(text)
}

// 14

function first(){
  document.getElementById("normal").src = "img/car.jpeg"
  document.getElementById("link").href = "img/car.jpeg"
}

function hover(){
 document.getElementById("normal").src = "img/bike.jpg"
 document.getElementById("link").href = "img/car.jpeg"
}









