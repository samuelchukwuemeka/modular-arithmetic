// Copyright 2017 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// https://samuelchukwuemeka.github.io/modular-arithmetic/

"use strict";

// Division, Modulo and GCD Calculations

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


// Division Calculation
document.getElementById("divisibility").addEventListener("submit", divisibility);
function divisibility(event) {
    event.preventDefault();

    var divisor = parseFloat(document.getElementById("divisor").value, 10),
            dividend = parseFloat(document.getElementById("dividend").value, 10) || 0,
            quotient,
            remainder;
    
    if (divisor === 0){
        alert("The divisor cannot be zero.\nYou cannot divide anything by nothing.\nOnly GOD can do that.");
        quit();
    }
    
    if (divisor < 0){
        alert("The divisor should not be negative.\nTo use this calculator, we are only interested in positive divisors.");
        quit();
    }

    if (dividend === 0) {
        quotient = 0;
    }
    if (dividend > 0) {
        quotient = (dividend - (dividend % divisor)) / divisor;
    }
    if (dividend < 0) {
        quotient = ((dividend - (dividend % divisor)) / divisor) - 1 ;
    }
    
    remainder = mod(dividend, divisor);

    document.getElementById("quotient").value = quotient;
    document.getElementById("remainder").value = remainder;
}


// Modulo Calculation
document.getElementById("modulo").addEventListener("submit", modulo);
function modulo(event) {
    event.preventDefault();

    var numberMod = parseFloat(document.getElementById("numberMod").value, 10) || 0,
        modNumber = parseFloat(document.getElementById("modNumber").value, 10) || 0,
        answer;  

        answer = mod(numberMod, modNumber);
       
document.getElementById("answer").value = answer;

}


// GCD Calculation
// Calculate the GCD of two numbers
document.getElementById("gcd").addEventListener("submit", gcd);
function gcd(event) {
    event.preventDefault();
    event.stopPropagation();

    var num1GCD = parseFloat(document.getElementById("num1GCD").value, 10) || 0,
        num2GCD = parseFloat(document.getElementById("num2GCD").value, 10) || 0,
        answerGCD;  

        answerGCD = gcdNum(num1GCD, num2GCD);
       
document.getElementById("answerGCD").value = answerGCD;

}


// Calculate the GCD of an array of numbers
document.getElementById("gcdArray").addEventListener("submit", gcdArray);
function gcdArray(event) {
    event.preventDefault();
    event.stopPropagation();

    var array1GCD = document.getElementById("array1GCD").value,
        arrayGCD = array1GCD.split(','),
        answerGCDArray;
        
    var greatestCommonFactor = function (a, b) {
        return a ? greatestCommonFactor(b % a, a) : b;
    };

    answerGCDArray = arrayGCD.reduce(greatestCommonFactor);
        
document.getElementById("answerGCDArray").value = answerGCDArray;
}


// LCM Calculation
// Calculate the LCM of two numbers
document.getElementById("lcm").addEventListener("submit", lcm);
function lcm(event) {
    event.preventDefault();
    event.stopPropagation();

    var num1LCM = parseFloat(document.getElementById("num1LCM").value, 10) || 0,
        num2LCM = parseFloat(document.getElementById("num2LCM").value, 10) || 0,
        answerLCM;  

        answerLCM = lcmNum(num1LCM, num2LCM);
       
document.getElementById("answerLCM").value = answerLCM;

}


// Calculate the LCM of an array of numbers
document.getElementById("lcmArray").addEventListener("submit", lcmArray);
function lcmArray(event) {
    event.preventDefault();
    event.stopPropagation();

    var array1LCM = document.getElementById("array1LCM").value,
        arrayLCM = array1LCM.split(','),
        answerLCMArray;
        
    var greatestCommonDivisor = function (a, b) {
        return a ? greatestCommonDivisor(b % a, a) : b;
    };

    var leastCommonMultiple = function (a, b) {
        return Math.abs(a * b) / greatestCommonDivisor(a, b);
    };

    answerLCMArray = arrayLCM.reduce(leastCommonMultiple);
        
document.getElementById("answerLCMArray").value = answerLCMArray;
}

