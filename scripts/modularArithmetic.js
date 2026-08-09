// Copyright 2017 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// https://samuelchukwuemeka.github.io/modular-arithmetic/

"use strict";

// Answers to the Questions
function answers(answer) {
    var e = document.getElementById(answer);
    if (e.style.display === 'block' || e.style.display ==='') e.style.display = 'none';
    else e.style.display = 'block';
}

// Modulo, GCD, LCD, Modular Inverse, Modular Exponentiation Functions
// Some code obtained from https://www.w3resource.com/javascript-exercises/javascript-math-exercise-47.php

function mod(c, d){
    return c - (d * Math.floor(c/d));
}

function gcdNum(m, n){
    if ( !n ){
        return m;
    }
    return gcdNum(n, m % n);
}

function lcmNum(m, n){
    return Math.abs(m * n) / gcdNum(m, n);
}


function extendedEuclid(a, b) {
  a = +a;
  b = +b;
  if (a !== a || b !== b) {
    return [NaN, NaN, NaN];
  }
  
  if (a === Infinity || a === -Infinity || b === Infinity || b === -Infinity) {
    return [Infinity, Infinity, Infinity];
  }
  // Checks if a or b are decimals
  if ((a % 1 !== 0) || (b % 1 !== 0)) {
    return false;
  }
  var signX = (a < 0) ? -1 : 1,
    signY = (b < 0) ? -1 : 1,
    x = 0,
    y = 1,
    u = 1,
    v = 0,
    q, r, m, n;
  a = Math.abs(a);
  b = Math.abs(b);

  while (a !== 0) {
    q = Math.floor(b / a);
    r = b % a;
    m = x - u * q;
    n = y - v * q;
    b = a;
    a = r;
    x = u;
    y = v;
    u = m;
    v = n;
  }
  return [b, signX * x, signY * y];
}


function modularInverse(a, b) {
  a = +a;
  b = +b;
  if (a !== a || b !== b) {
    return [NaN, NaN, NaN];
  }
  
  if (a === Infinity || a === -Infinity || b === Infinity || b === -Infinity) {
    return [Infinity, Infinity, Infinity];
  }
  // Checks if a or b are decimals
  if ((a % 1 !== 0) || (b % 1 !== 0)) {
    return false;
  }
  var signX = (a < 0) ? -1 : 1,
    //signY = (b < 0) ? -1 : 1,
    x = 0,
    y = 1,
    u = 1,
    v = 0,
    q, r, m, n;
  a = Math.abs(a);
  b = Math.abs(b);

  while (a !== 0) {
    q = Math.floor(b / a);
    r = b % a;
    m = x - u * q;
    n = y - v * q;
    b = a;
    a = r;
    x = u;
    y = v;
    u = m;
    v = n;
  }
  return signX * x;
}


function modExp(c, d, m) {
    if ((c < 1) || (d < 0) || (m < 1)) {
        alert("The base cannot be less than 1" + "\n" +
                "The exponent cannot be less than zero" + "\n" +
                "The modulo cannot be less than 1");
    }
    var result = 1;
    while (d > 0) {
        if ((d % 2) === 1) {
            result = (result * c) % m;
        }
        c = (c * c) % m;
        d = Math.floor(d / 2);
    }
    return (result);
}


// Modular Inverse Calculation
document.getElementById("inverseMod").addEventListener("submit", inverseMod);
function inverseMod(event) {
    event.preventDefault();

    var numberInverse = parseInt(document.getElementById("numberInverse").value, 10) || 0,
        moduloInverse = parseInt(document.getElementById("moduloInverse").value, 10),
        answerInverse;  

        answerInverse = modularInverse(numberInverse, moduloInverse);
        
    if (answerInverse < 0){
            answerInverse = mod(answerInverse, moduloInverse);
        }
       
document.getElementById("answerInverse").value = answerInverse;

}


// Extended Euclidean Algorithm
// Calculate the GCD and the Bezout's coefficients of two numbers
document.getElementById("extendedEuclid").addEventListener("submit", extendedEuclid);
function extendedEuclid(event) {
    event.preventDefault();

    var euclid1 = parseInt(document.getElementById("euclid1").value, 10) || 0,
        euclid2 = parseInt(document.getElementById("euclid2").value, 10) || 0,
        answerXGCD;  

        answerXGCD = math.xgcd(euclid1, euclid2);
       
document.getElementById("answerXGCD").value = answerXGCD;

}


// Linear Congruence Calculation
document.getElementById("linearCongruenceCalculation").addEventListener("submit", linearCongruenceCalculation);
function linearCongruenceCalculation(event) {
    event.preventDefault();

    var numberVariableCongruence = parseInt(document.getElementById("numberVariableCongruence").value, 10) || 0,
        numberCongruence = parseInt(document.getElementById("numberCongruence").value, 10) || 0,
        moduloCongruence = parseInt(document.getElementById("moduloCongruence").value, 10),
        numberInverseCongruence,
        productCongruence,
        answerCongruence;  

        numberInverseCongruence = modularInverse(numberVariableCongruence, moduloCongruence);
        
    if (numberInverseCongruence < 0){
            numberInverseCongruence = mod(numberInverseCongruence, moduloCongruence);
        }
        
        productCongruence = numberInverseCongruence * numberCongruence;
        
        answerCongruence = mod(productCongruence, moduloCongruence);
       
document.getElementById("answerCongruence").value = answerCongruence;

}


// Modular Exponentiation Calculation
document.getElementById("modularExp").addEventListener("submit", modularExp);
function modularExp(event) {
    event.preventDefault();

    var baseNumber = parseFloat(document.getElementById("baseNumber").value, 10) || 0,
        exponent = parseFloat(document.getElementById("exponent").value, 10) || 0,
        moduloNumber = parseFloat(document.getElementById("moduloNumber").value, 10) || 0,
        answerModularExp;  

        answerModularExp = modExp(baseNumber, exponent, moduloNumber);
       
document.getElementById("answerModularExp").value = answerModularExp;

}


// ISBN-10 Check Digit Calculation
// Calculate the Check Digit
document.getElementById("calculateCheckDigitISBN10").addEventListener("submit", calculateCheckDigitISBN10);
function calculateCheckDigitISBN10(event) {
    event.preventDefault();

    var firstDigitISBN10 = parseFloat(document.getElementById("firstDigitISBN10").value, 10) || 0,
        secondDigitISBN10 = parseFloat(document.getElementById("secondDigitISBN10").value, 10) || 0,
        thirdDigitISBN10 = parseFloat(document.getElementById("thirdDigitISBN10").value, 10) || 0,
        fourthDigitISBN10 = parseFloat(document.getElementById("fourthDigitISBN10").value, 10) || 0,
        fifthDigitISBN10 = parseFloat(document.getElementById("fifthDigitISBN10").value, 10) || 0,
        sixthDigitISBN10 = parseFloat(document.getElementById("sixthDigitISBN10").value, 10) || 0,
        seventhDigitISBN10 = parseFloat(document.getElementById("seventhDigitISBN10").value, 10) || 0,
        eighthDigitISBN10 = parseFloat(document.getElementById("eighthDigitISBN10").value, 10) || 0,
        ninthDigitISBN10 = parseFloat(document.getElementById("ninthDigitISBN10").value, 10) || 0,
        sumISBN10,
        checkDigitISBN10;  

        sumISBN10 = (1 * firstDigitISBN10) + (2 * secondDigitISBN10) + (3 * thirdDigitISBN10) + (4 * fourthDigitISBN10) +
                (5 * fifthDigitISBN10) + (6 * sixthDigitISBN10) + (7 * seventhDigitISBN10) + (8 * eighthDigitISBN10) +
                (9 * ninthDigitISBN10);        

        checkDigitISBN10 = mod(sumISBN10, 11);
        
        if(checkDigitISBN10 === 10){
            checkDigitISBN10 = "X";
        }
       
document.getElementById("checkDigitISBN10").value = checkDigitISBN10;
}


// ISBN-10 Check Digit Calculation
// Determine if it is valid
// Convert to ISBN-13 
document.getElementById("convertISBN10").addEventListener("submit", convertISBN10);
function convertISBN10(event) {
    event.preventDefault();

    var firstDigitConvertISBN10 = parseFloat(document.getElementById("firstDigitConvertISBN10").value, 10) || 0,
            secondDigitConvertISBN10 = parseFloat(document.getElementById("secondDigitConvertISBN10").value, 10) || 0,
            thirdDigitConvertISBN10 = parseFloat(document.getElementById("thirdDigitConvertISBN10").value, 10) || 0,
            fourthDigitConvertISBN10 = parseFloat(document.getElementById("fourthDigitConvertISBN10").value, 10) || 0,
            fifthDigitConvertISBN10 = parseFloat(document.getElementById("fifthDigitConvertISBN10").value, 10) || 0,
            sixthDigitConvertISBN10 = parseFloat(document.getElementById("sixthDigitConvertISBN10").value, 10) || 0,
            seventhDigitConvertISBN10 = parseFloat(document.getElementById("seventhDigitConvertISBN10").value, 10) || 0,
            eighthDigitConvertISBN10 = parseFloat(document.getElementById("eighthDigitConvertISBN10").value, 10) || 0,
            ninthDigitConvertISBN10 = parseFloat(document.getElementById("ninthDigitConvertISBN10").value, 10) || 0,
            checkDigitConvertISBN10 = document.getElementById("checkDigitConvertISBN10").value,
            validISBN10,
            remainderISBN10,
            messageISBN10,
            fourthDigitConvertedISBN13,
            fifthDigitConvertedISBN13,
            sixthDigitConvertedISBN13,
            seventhDigitConvertedISBN13,
            eighthDigitConvertedISBN13,
            ninthDigitConvertedISBN13,
            tenthDigitConvertedISBN13,
            eleventhDigitConvertedISBN13,
            twelfthDigitConvertedISBN13,
            sumDigitConvertedISBN13,
            remainderDigitConvertedISBN13,
            checkDigitConvertedISBN13;

    if (checkDigitConvertISBN10 === "X") {
        checkDigitConvertISBN10 = 10;
    }

    validISBN10 = (1 * firstDigitConvertISBN10) + (2 * secondDigitConvertISBN10) + (3 * thirdDigitConvertISBN10) + (4 * fourthDigitConvertISBN10) +
            (5 * fifthDigitConvertISBN10) + (6 * sixthDigitConvertISBN10) + (7 * seventhDigitConvertISBN10) + (8 * eighthDigitConvertISBN10) +
            (9 * ninthDigitConvertISBN10) + (10 * checkDigitConvertISBN10);

    remainderISBN10 = mod(validISBN10, 11);

    if (remainderISBN10 === 0) {
        messageISBN10 = "The <b>ISBN-10</b> is valid";
        document.getElementById("messageISBN10").innerHTML = messageISBN10;
    }
    if (remainderISBN10 !== 0) {
        messageISBN10 = "The <b>ISBN-10</b> is not valid.\nPlease check what you typed to ensure you typed it correctly";
        document.getElementById("messageISBN10").innerHTML = messageISBN10;
        quit();
    }

    fourthDigitConvertedISBN13 = firstDigitConvertISBN10;
    fifthDigitConvertedISBN13 = secondDigitConvertISBN10;
    sixthDigitConvertedISBN13 = thirdDigitConvertISBN10;
    seventhDigitConvertedISBN13 = fourthDigitConvertISBN10;
    eighthDigitConvertedISBN13 = fifthDigitConvertISBN10;
    ninthDigitConvertedISBN13 = sixthDigitConvertISBN10;
    tenthDigitConvertedISBN13 = seventhDigitConvertISBN10;
    eleventhDigitConvertedISBN13 = eighthDigitConvertISBN10;
    twelfthDigitConvertedISBN13 = ninthDigitConvertISBN10;

    sumDigitConvertedISBN13 = 38 + (3 * fourthDigitConvertedISBN13) + (1 * fifthDigitConvertedISBN13) + (3 * sixthDigitConvertedISBN13) + (1 * seventhDigitConvertedISBN13) +
            (3 * eighthDigitConvertedISBN13) + (1 * ninthDigitConvertedISBN13) + (3 * tenthDigitConvertedISBN13) + (1 * eleventhDigitConvertedISBN13) +
            (3 * twelfthDigitConvertedISBN13);
    
    remainderDigitConvertedISBN13 = mod(sumDigitConvertedISBN13, 10);
    
    checkDigitConvertedISBN13 = 10 - remainderDigitConvertedISBN13;

    document.getElementById("fourthDigitConvertedISBN13").value = fourthDigitConvertedISBN13;
    document.getElementById("fifthDigitConvertedISBN13").value = fifthDigitConvertedISBN13;
    document.getElementById("sixthDigitConvertedISBN13").value = sixthDigitConvertedISBN13;
    document.getElementById("seventhDigitConvertedISBN13").value = seventhDigitConvertedISBN13;
    document.getElementById("eighthDigitConvertedISBN13").value = eighthDigitConvertedISBN13;
    document.getElementById("ninthDigitConvertedISBN13").value = ninthDigitConvertedISBN13;
    document.getElementById("tenthDigitConvertedISBN13").value = tenthDigitConvertedISBN13;
    document.getElementById("eleventhDigitConvertedISBN13").value = eleventhDigitConvertedISBN13;
    document.getElementById("twelfthDigitConvertedISBN13").value = twelfthDigitConvertedISBN13;
    document.getElementById("checkDigitConvertedISBN13").value = checkDigitConvertedISBN13;
}


// ISBN-13 Check Digit Calculation
// Calculate the Check Digit
document.getElementById("calculateCheckDigitISBN13").addEventListener("submit", calculateCheckDigitISBN13);
function calculateCheckDigitISBN13(event) {
    event.preventDefault();

    var fourthDigitISBN13 = parseFloat(document.getElementById("fourthDigitISBN13").value, 10) || 0,
        fifthDigitISBN13 = parseFloat(document.getElementById("fifthDigitISBN13").value, 10) || 0,
        sixthDigitISBN13 = parseFloat(document.getElementById("sixthDigitISBN13").value, 10) || 0,
        seventhDigitISBN13 = parseFloat(document.getElementById("seventhDigitISBN13").value, 10) || 0,
        eighthDigitISBN13 = parseFloat(document.getElementById("eighthDigitISBN13").value, 10) || 0,
        ninthDigitISBN13 = parseFloat(document.getElementById("ninthDigitISBN13").value, 10) || 0,
        tenthDigitISBN13 = parseFloat(document.getElementById("tenthDigitISBN13").value, 10) || 0,
        eleventhDigitISBN13 = parseFloat(document.getElementById("eleventhDigitISBN13").value, 10) || 0,
        twelfthDigitISBN13 = parseFloat(document.getElementById("twelfthDigitISBN13").value, 10) || 0,
        sumISBN13,
        remainderISBN13,
        checkDigitISBN13;  

        sumISBN13 = 38 + (3 * fourthDigitISBN13) + (1 * fifthDigitISBN13) + (3 * sixthDigitISBN13) + (1 * seventhDigitISBN13) +
                (3 * eighthDigitISBN13) + (1 * ninthDigitISBN13) + (3 * tenthDigitISBN13) + (1 * eleventhDigitISBN13) +
                (3 * twelfthDigitISBN13);   
        
        remainderISBN13 = mod(sumISBN13, 10);
        
        checkDigitISBN13 = 10 - remainderISBN13;
        
document.getElementById("checkDigitISBN13").value = checkDigitISBN13;
}

// ISBN-13 Check Digit Calculation
// Determine if it is valid
// Convert to ISBN-10 
document.getElementById("convertISBN13").addEventListener("submit", convertISBN13);
function convertISBN13(event) {
    event.preventDefault();

        var fourthDigitConvertISBN13 = parseFloat(document.getElementById("fourthDigitConvertISBN13").value, 10) || 0,
            fifthDigitConvertISBN13 = parseFloat(document.getElementById("fifthDigitConvertISBN13").value, 10) || 0,
            sixthDigitConvertISBN13 = parseFloat(document.getElementById("sixthDigitConvertISBN13").value, 10) || 0,
            seventhDigitConvertISBN13 = parseFloat(document.getElementById("seventhDigitConvertISBN13").value, 10) || 0,
            eighthDigitConvertISBN13 = parseFloat(document.getElementById("eighthDigitConvertISBN13").value, 10) || 0,
            ninthDigitConvertISBN13 = parseFloat(document.getElementById("ninthDigitConvertISBN13").value, 10) || 0,
            tenthDigitConvertISBN13 = parseFloat(document.getElementById("tenthDigitConvertISBN13").value, 10) || 0,
            eleventhDigitConvertISBN13 = parseFloat(document.getElementById("eleventhDigitConvertISBN13").value, 10) || 0,
            twelfthDigitConvertISBN13 = parseFloat(document.getElementById("twelfthDigitConvertISBN13").value, 10) || 0,
            checkDigitConvertISBN13 = parseFloat(document.getElementById("checkDigitConvertISBN13").value, 10) || 0,
            validISBN13,
            remainderISBN13,
            messageISBN13,
            firstDigitConvertedISBN10,
            secondDigitConvertedISBN10,
            thirdDigitConvertedISBN10,
            fourthDigitConvertedISBN10,
            fifthDigitConvertedISBN10,
            sixthDigitConvertedISBN10,
            seventhDigitConvertedISBN10,
            eighthDigitConvertedISBN10,
            ninthDigitConvertedISBN10,
            sumDigitConvertedISBN10,
            checkDigitConvertedISBN10;


    validISBN13 = 38 + (3 * fourthDigitConvertISBN13) + (1 * fifthDigitConvertISBN13) + (3 * sixthDigitConvertISBN13) + (1 * seventhDigitConvertISBN13) +
            (3 * eighthDigitConvertISBN13) + (1 * ninthDigitConvertISBN13) + (3 * tenthDigitConvertISBN13) + (1 * eleventhDigitConvertISBN13) +
            (3 * twelfthDigitConvertISBN13) + (1 * checkDigitConvertISBN13);

    remainderISBN13 = mod(validISBN13, 10);

    if (remainderISBN13 === 0) {
        messageISBN13 = "The <b>ISBN-13</b> is valid";
        document.getElementById("messageISBN13").innerHTML = messageISBN13;
    }
    if (remainderISBN13 !== 0) {
        messageISBN13 = "The <b>ISBN-13</b> is not valid.\nPlease check what you typed to ensure you typed it correctly";
        document.getElementById("messageISBN13").innerHTML = messageISBN13;
        quit();
    }

    firstDigitConvertedISBN10 = fourthDigitConvertISBN13;
    secondDigitConvertedISBN10 = fifthDigitConvertISBN13;
    thirdDigitConvertedISBN10 = sixthDigitConvertISBN13;
    fourthDigitConvertedISBN10 = seventhDigitConvertISBN13;
    fifthDigitConvertedISBN10 = eighthDigitConvertISBN13;
    sixthDigitConvertedISBN10 = ninthDigitConvertISBN13;
    seventhDigitConvertedISBN10 = tenthDigitConvertISBN13;
    eighthDigitConvertedISBN10 = eleventhDigitConvertISBN13;
    ninthDigitConvertedISBN10 = twelfthDigitConvertISBN13;

    sumDigitConvertedISBN10 = (1 * firstDigitConvertedISBN10) + (2 * secondDigitConvertedISBN10) + (3 * thirdDigitConvertedISBN10) + (4 * fourthDigitConvertedISBN10) +
            (5 * fifthDigitConvertedISBN10) + (6 * sixthDigitConvertedISBN10) + (7 * seventhDigitConvertedISBN10) + (8 * eighthDigitConvertedISBN10) +
            (9 * ninthDigitConvertedISBN10);
    
    checkDigitConvertedISBN10 = mod(sumDigitConvertedISBN10, 11);
    
    if (checkDigitConvertedISBN10 === 10) {
        checkDigitConvertedISBN10 = "X";
    }
    
    document.getElementById("firstDigitConvertedISBN10").value = firstDigitConvertedISBN10;
    document.getElementById("secondDigitConvertedISBN10").value = secondDigitConvertedISBN10;
    document.getElementById("thirdDigitConvertedISBN10").value = thirdDigitConvertedISBN10;
    document.getElementById("fourthDigitConvertedISBN10").value = fourthDigitConvertedISBN10;
    document.getElementById("fifthDigitConvertedISBN10").value = fifthDigitConvertedISBN10;
    document.getElementById("sixthDigitConvertedISBN10").value = sixthDigitConvertedISBN10;
    document.getElementById("seventhDigitConvertedISBN10").value = seventhDigitConvertedISBN10;
    document.getElementById("eighthDigitConvertedISBN10").value = eighthDigitConvertedISBN10;
    document.getElementById("ninthDigitConvertedISBN10").value = ninthDigitConvertedISBN10;
    document.getElementById("checkDigitConvertedISBN10").value = checkDigitConvertedISBN10;
}