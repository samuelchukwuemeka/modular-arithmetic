// Copyright 2017 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// https://samuelchukwuemeka.github.io/modular-arithmetic/

"use strict";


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



// Set of 2 Linear Congruences
// Calculate the value of the variable
// Method Used: Chinese Remainder Theorem

document.getElementById("linearCongruenceSet2").addEventListener("submit", linearCongruenceSet2);
function linearCongruenceSet2(event) {
    event.preventDefault();
    event.stopPropagation();

        var numberCongruence1set2 = parseInt(document.getElementById("numberCongruence1set2").value, 10) || 0,
            numberCongruence2set2 = parseInt(document.getElementById("numberCongruence2set2").value, 10) || 0,
            moduloCongruence1set2 = parseInt(document.getElementById("moduloCongruence1set2").value, 10),
            moduloCongruence2set2 = parseInt(document.getElementById("moduloCongruence2set2").value, 10),
            productModuloSet2,
            modulo1set2,
            modulo2set2,
            inverseModulo1set2,
            inverseModulo2set2,
            answerSet2,
            answerCongruenceSet2;
    
    if(gcdNum(moduloCongruence2set2, moduloCongruence1set2) !== 1){
        alert("The moduli are not relatively prime \nThis calculator only solves linear congruencies of relatively prime moduli");
        quit();
    }

    productModuloSet2 = moduloCongruence1set2 * moduloCongruence2set2;

    modulo1set2 = productModuloSet2 / moduloCongruence1set2;

    modulo2set2 = productModuloSet2 / moduloCongruence2set2;

    inverseModulo1set2 = modularInverse(modulo1set2, moduloCongruence1set2);

    if (inverseModulo1set2 < 0) {
        inverseModulo1set2 = mod(inverseModulo1set2, moduloCongruence1set2);
    }

    inverseModulo2set2 = modularInverse(modulo2set2, moduloCongruence2set2);

    if (inverseModulo2set2 < 0) {
        inverseModulo2set2 = mod(inverseModulo2set2, moduloCongruence2set2);
    }
    
    answerSet2 = (numberCongruence1set2 * modulo1set2 *  inverseModulo1set2) + (numberCongruence2set2 * modulo2set2 *  inverseModulo2set2);
    
    answerCongruenceSet2 = mod(answerSet2, productModuloSet2);

    document.getElementById("answerCongruenceSet2").value = answerCongruenceSet2;
}



// Set of 3 Linear Congruences
// Calculate the value of the variable
// Method Used: Chinese Remainder Theorem

document.getElementById("linearCongruenceSet3").addEventListener("submit", linearCongruenceSet3);
function linearCongruenceSet3(event) {
    event.preventDefault();
    event.stopPropagation();

    var numberCongruence1set3 = parseInt(document.getElementById("numberCongruence1set3").value, 10) || 0,
            numberCongruence2set3 = parseInt(document.getElementById("numberCongruence2set3").value, 10) || 0,
            numberCongruence3set3 = parseInt(document.getElementById("numberCongruence3set3").value, 10) || 0,
            moduloCongruence1set3 = parseInt(document.getElementById("moduloCongruence1set3").value, 10),
            moduloCongruence2set3 = parseInt(document.getElementById("moduloCongruence2set3").value, 10),
            moduloCongruence3set3 = parseInt(document.getElementById("moduloCongruence3set3").value, 10),
            productModuloSet3,
            modulo1set3,
            modulo2set3,
            modulo3set3,
            inverseModulo1set3,
            inverseModulo2set3,
            inverseModulo3set3,
            answerSet3,
            answerCongruenceSet3;
    
    if((gcdNum(moduloCongruence3set3, moduloCongruence2set3) !== 1) || (gcdNum(moduloCongruence3set3, moduloCongruence1set3) !== 1) || (gcdNum(moduloCongruence2set3, moduloCongruence1set3)!== 1)) {
        alert("The moduli are not relatively prime \nThis calculator only solves linear congruencies of relatively prime moduli");
        quit();
    }

    productModuloSet3 = moduloCongruence1set3 * moduloCongruence2set3 * moduloCongruence3set3;

    modulo1set3 = productModuloSet3 / moduloCongruence1set3;

    modulo2set3 = productModuloSet3 / moduloCongruence2set3;
    
    modulo3set3 = productModuloSet3 / moduloCongruence3set3;

    inverseModulo1set3 = modularInverse(modulo1set3, moduloCongruence1set3);

    if (inverseModulo1set3 < 0) {
        inverseModulo1set3 = mod(inverseModulo1set3, moduloCongruence1set3);
    }

    inverseModulo2set3 = modularInverse(modulo2set3, moduloCongruence2set3);

    if (inverseModulo2set3 < 0) {
        inverseModulo2set3 = mod(inverseModulo2set3, moduloCongruence2set3);
    }
    
    inverseModulo3set3 = modularInverse(modulo3set3, moduloCongruence3set3);

    if (inverseModulo3set3 < 0) {
        inverseModulo3set3 = mod(inverseModulo3set3, moduloCongruence3set3);
    }
    
    answerSet3 = (numberCongruence1set3 * modulo1set3 *  inverseModulo1set3) + (numberCongruence2set3 * modulo2set3 *  inverseModulo2set3) + (numberCongruence3set3 * modulo3set3 *  inverseModulo3set3);
    
    answerCongruenceSet3 = mod(answerSet3, productModuloSet3);

    document.getElementById("answerCongruenceSet3").value = answerCongruenceSet3;
}



// Set of 4 Linear Congruences
// Calculate the value of the variable
// Method Used: Chinese Remainder Theorem

document.getElementById("linearCongruenceSet4").addEventListener("submit", linearCongruenceSet4);
function linearCongruenceSet4(event) {
    event.preventDefault();
    event.stopPropagation();

    var numberCongruence1set4 = parseInt(document.getElementById("numberCongruence1set4").value, 10) || 0,
            numberCongruence2set4 = parseInt(document.getElementById("numberCongruence2set4").value, 10) || 0,
            numberCongruence3set4 = parseInt(document.getElementById("numberCongruence3set4").value, 10) || 0,
            numberCongruence4set4 = parseInt(document.getElementById("numberCongruence4set4").value, 10) || 0,
            moduloCongruence1set4 = parseInt(document.getElementById("moduloCongruence1set4").value, 10),
            moduloCongruence2set4 = parseInt(document.getElementById("moduloCongruence2set4").value, 10),
            moduloCongruence3set4 = parseInt(document.getElementById("moduloCongruence3set4").value, 10),
            moduloCongruence4set4 = parseInt(document.getElementById("moduloCongruence4set4").value, 10),
            productModuloSet4,
            modulo1set4,
            modulo2set4,
            modulo3set4,
            modulo4set4,
            inverseModulo1set4,
            inverseModulo2set4,
            inverseModulo3set4,
            inverseModulo4set4,
            answerSet4,
            answerCongruenceSet4;
    
    if((gcdNum(moduloCongruence4set4, moduloCongruence3set4) !== 1) || (gcdNum(moduloCongruence4set4, moduloCongruence2set4) !== 1) || (gcdNum(moduloCongruence4set4, moduloCongruence1set4)!== 1) || (gcdNum(moduloCongruence3set4, moduloCongruence2set4) !== 1) || (gcdNum(moduloCongruence3set4, moduloCongruence1set4) !== 1) || (gcdNum(moduloCongruence2set4, moduloCongruence1set4)!== 1)) {
        alert("The moduli are not relatively prime \nThis calculator only solves linear congruencies of relatively prime moduli");
        quit();
    }

    productModuloSet4 = moduloCongruence1set4 * moduloCongruence2set4 * moduloCongruence3set4 * moduloCongruence4set4;

    modulo1set4 = productModuloSet4 / moduloCongruence1set4;

    modulo2set4 = productModuloSet4 / moduloCongruence2set4;
    
    modulo3set4 = productModuloSet4 / moduloCongruence3set4;
    
    modulo4set4 = productModuloSet4 / moduloCongruence4set4;

    inverseModulo1set4 = modularInverse(modulo1set4, moduloCongruence1set4);

    if (inverseModulo1set4 < 0) {
        inverseModulo1set4 = mod(inverseModulo1set4, moduloCongruence1set4);
    }

    inverseModulo2set4 = modularInverse(modulo2set4, moduloCongruence2set4);

    if (inverseModulo2set4 < 0) {
        inverseModulo2set4 = mod(inverseModulo2set4, moduloCongruence2set4);
    }
    
    inverseModulo3set4 = modularInverse(modulo3set4, moduloCongruence3set4);

    if (inverseModulo3set4 < 0) {
        inverseModulo3set4 = mod(inverseModulo3set4, moduloCongruence3set4);
    }
    
    inverseModulo4set4 = modularInverse(modulo4set4, moduloCongruence4set4);

    if (inverseModulo4set4 < 0) {
        inverseModulo4set4 = mod(inverseModulo4set4, moduloCongruence4set4);
    }
    
    answerSet4 = (numberCongruence1set4 * modulo1set4 *  inverseModulo1set4) + (numberCongruence2set4 * modulo2set4 *  inverseModulo2set4) + (numberCongruence3set4 * modulo3set4 *  inverseModulo3set4) + (numberCongruence4set4 * modulo4set4 *  inverseModulo4set4);
    
    answerCongruenceSet4 = mod(answerSet4, productModuloSet4);

    document.getElementById("answerCongruenceSet4").value = answerCongruenceSet4;
}


// Set of 5 Linear Congruences
// Calculate the value of the variable
// Method Used: Chinese Remainder Theorem

document.getElementById("linearCongruenceSet5").addEventListener("submit", linearCongruenceSet5);
function linearCongruenceSet5(event) {
    event.preventDefault();
    event.stopPropagation();

    var numberCongruence1set5 = parseInt(document.getElementById("numberCongruence1set5").value, 10) || 0,
            numberCongruence2set5 = parseInt(document.getElementById("numberCongruence2set5").value, 10) || 0,
            numberCongruence3set5 = parseInt(document.getElementById("numberCongruence3set5").value, 10) || 0,
            numberCongruence4set5 = parseInt(document.getElementById("numberCongruence4set5").value, 10) || 0,
            numberCongruence5set5 = parseInt(document.getElementById("numberCongruence5set5").value, 10) || 0,
            moduloCongruence1set5 = parseInt(document.getElementById("moduloCongruence1set5").value, 10),
            moduloCongruence2set5 = parseInt(document.getElementById("moduloCongruence2set5").value, 10),
            moduloCongruence3set5 = parseInt(document.getElementById("moduloCongruence3set5").value, 10),
            moduloCongruence4set5 = parseInt(document.getElementById("moduloCongruence4set5").value, 10),
            moduloCongruence5set5 = parseInt(document.getElementById("moduloCongruence5set5").value, 10),
            productModuloSet5,
            modulo1set5,
            modulo2set5,
            modulo3set5,
            modulo4set5,
            modulo5set5,
            inverseModulo1set5,
            inverseModulo2set5,
            inverseModulo3set5,
            inverseModulo4set5,
            inverseModulo5set5,
            answerSet5,
            answerCongruenceSet5;
    
    if((gcdNum(moduloCongruence5set5, moduloCongruence4set5) !== 1) || (gcdNum(moduloCongruence5set5, moduloCongruence3set5) !== 1) || (gcdNum(moduloCongruence5set5, moduloCongruence2set5)!== 1) || (gcdNum(moduloCongruence5set5, moduloCongruence1set5) !== 1) || (gcdNum(moduloCongruence4set5, moduloCongruence3set5) !== 1) || (gcdNum(moduloCongruence4set5, moduloCongruence2set5) !== 1) || (gcdNum(moduloCongruence4set5, moduloCongruence1set5)!== 1) || (gcdNum(moduloCongruence3set5, moduloCongruence2set5) !== 1) || (gcdNum(moduloCongruence3set5, moduloCongruence1set5) !== 1) || (gcdNum(moduloCongruence2set5, moduloCongruence1set5)!== 1)) {
        alert("The moduli are not relatively prime \nThis calculator only solves linear congruencies of relatively prime moduli");
        quit();
    }

    productModuloSet5 = moduloCongruence1set5 * moduloCongruence2set5 * moduloCongruence3set5 * moduloCongruence4set5 * moduloCongruence5set5;

    modulo1set5 = productModuloSet5 / moduloCongruence1set5;

    modulo2set5 = productModuloSet5 / moduloCongruence2set5;
    
    modulo3set5 = productModuloSet5 / moduloCongruence3set5;
    
    modulo4set5 = productModuloSet5 / moduloCongruence4set5;
    
    modulo5set5 = productModuloSet5 / moduloCongruence5set5;

    inverseModulo1set5 = modularInverse(modulo1set5, moduloCongruence1set5);

    if (inverseModulo1set5 < 0) {
        inverseModulo1set5 = mod(inverseModulo1set5, moduloCongruence1set5);
    }

    inverseModulo2set5 = modularInverse(modulo2set5, moduloCongruence2set5);

    if (inverseModulo2set5 < 0) {
        inverseModulo2set5 = mod(inverseModulo2set5, moduloCongruence2set5);
    }
    
    inverseModulo3set5 = modularInverse(modulo3set5, moduloCongruence3set5);

    if (inverseModulo3set5 < 0) {
        inverseModulo3set5 = mod(inverseModulo3set5, moduloCongruence3set5);
    }
    
    inverseModulo4set5 = modularInverse(modulo4set5, moduloCongruence4set5);

    if (inverseModulo4set5 < 0) {
        inverseModulo4set5 = mod(inverseModulo4set5, moduloCongruence4set5);
    }
    
    inverseModulo5set5 = modularInverse(modulo5set5, moduloCongruence5set5);

    if (inverseModulo5set5 < 0) {
        inverseModulo5set5 = mod(inverseModulo5set5, moduloCongruence5set5);
    }
        
    answerSet5 = (numberCongruence1set5 * modulo1set5 *  inverseModulo1set5) + (numberCongruence2set5 * modulo2set5 *  inverseModulo2set5) + (numberCongruence3set5 * modulo3set5 *  inverseModulo3set5) + (numberCongruence4set5 * modulo4set5 *  inverseModulo4set5) + (numberCongruence5set5 * modulo5set5 *  inverseModulo5set5);
    
    answerCongruenceSet5 = mod(answerSet5, productModuloSet5);

    document.getElementById("answerCongruenceSet5").value = answerCongruenceSet5;
}