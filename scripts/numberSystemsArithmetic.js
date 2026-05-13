// Copyright 2017 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// www.chukwuemeka-samuel.appspot.com

"use strict";

// Arithmetic Operations in Different Number Systems

document.getElementById("arithmetic").addEventListener("submit", arithmetic);
function arithmetic(event) {
    
    var number1 = parseFloat(document.getElementById("number1").value, 10) || 0,
        base1 = parseFloat(document.getElementById("base1").value, 10) || 0,
        number2 = parseFloat(document.getElementById("number2").value, 10) || 0,
        base2 = parseFloat(document.getElementById("base2").value, 10) || 0,
        answerArithmeticSystem = document.getElementById("answerArithmeticSystem").value,
        sum,
        difference,
        product,
        quotient,
        answerArithmetic;
    
    var x = event.id;
    switch (x) {
        
        case 'addition':
            addition(x);
            break;
            
        case 'subtraction':
            subtraction(x);
            break;
            
        case 'multiplication':
            multiplication(x);
            break;
            
         case 'division':
            division(x);
            break;
  
        default:
            return false;
    }

function addition() {        
    sum = parseInt(number1, base1) + parseInt(number2, base2);
    
    if (answerArithmeticSystem === "binary") {
        answerArithmetic = parseInt(sum).toString(2);
    }

    if (answerArithmeticSystem === "ternary") {
        answerArithmetic = parseInt(sum).toString(3);
    }
    
    if (answerArithmeticSystem === "quaternary") {
        answerArithmetic = parseInt(sum).toString(4);
    }

    if (answerArithmeticSystem === "quinary") {
        answerArithmetic = parseInt(sum).toString(5);
    }
    
    if (answerArithmeticSystem === "senary") {
        answerArithmetic = parseInt(sum).toString(6);
    }

    if (answerArithmeticSystem === "septenary") {
        answerArithmetic = parseInt(sum).toString(7);
    }
    
    if (answerArithmeticSystem === "octal") {
        answerArithmetic = parseInt(sum).toString(8);
    }

    if (answerArithmeticSystem === "nonary") {
        answerArithmetic = parseInt(sum).toString(9);
    }
    
    if (answerArithmeticSystem === "decimal") {
        answerArithmetic = parseInt(sum).toString(10);
    }

    if (answerArithmeticSystem === "undecimal") {
        answerArithmetic = parseInt(sum).toString(11);
    }
    
    if (answerArithmeticSystem === "duodecimal") {
        answerArithmetic = parseInt(sum).toString(12);
    }

    if (answerArithmeticSystem === "tridecimal") {
        answerArithmetic = parseInt(sum).toString(13);
    }
    
    if (answerArithmeticSystem === "tetradecimal") {
        answerArithmetic = parseInt(sum).toString(14);
    }

    if (answerArithmeticSystem === "pentadecimal") {
        answerArithmetic = parseInt(sum).toString(15);
    }
    
    if (answerArithmeticSystem === "hexadecimal") {
        answerArithmetic = parseInt(sum).toString(16);
    }
   
}

function subtraction() {
    difference = parseInt(number1, base1) - parseInt(number2, base2);
    
    if (answerArithmeticSystem === "binary") {
        answerArithmetic = parseInt(difference).toString(2);
    }

    if (answerArithmeticSystem === "ternary") {
        answerArithmetic = parseInt(difference).toString(3);
    }
    
    if (answerArithmeticSystem === "quaternary") {
        answerArithmetic = parseInt(difference).toString(4);
    }

    if (answerArithmeticSystem === "quinary") {
        answerArithmetic = parseInt(difference).toString(5);
    }
    
    if (answerArithmeticSystem === "senary") {
        answerArithmetic = parseInt(difference).toString(6);
    }

    if (answerArithmeticSystem === "septenary") {
        answerArithmetic = parseInt(difference).toString(7);
    }
    
    if (answerArithmeticSystem === "octal") {
        answerArithmetic = parseInt(difference).toString(8);
    }

    if (answerArithmeticSystem === "nonary") {
        answerArithmetic = parseInt(difference).toString(9);
    }
    
    if (answerArithmeticSystem === "decimal") {
        answerArithmetic = parseInt(difference).toString(10);
    }

    if (answerArithmeticSystem === "undecimal") {
        answerArithmetic = parseInt(difference).toString(11);
    }
    
    if (answerArithmeticSystem === "duodecimal") {
        answerArithmetic = parseInt(difference).toString(12);
    }

    if (answerArithmeticSystem === "tridecimal") {
        answerArithmetic = parseInt(difference).toString(13);
    }
    
    if (answerArithmeticSystem === "tetradecimal") {
        answerArithmetic = parseInt(difference).toString(14);
    }

    if (answerArithmeticSystem === "pentadecimal") {
        answerArithmetic = parseInt(difference).toString(15);
    }
    
    if (answerArithmeticSystem === "hexadecimal") {
        answerArithmetic = parseInt(difference).toString(16);
    }
}

function multiplication() {
    product = parseInt(number1, base1) * parseInt(number2, base2);
    
    if (answerArithmeticSystem === "binary") {
        answerArithmetic = parseInt(product).toString(2);
    }

    if (answerArithmeticSystem === "ternary") {
        answerArithmetic = parseInt(product).toString(3);
    }
    
    if (answerArithmeticSystem === "quaternary") {
        answerArithmetic = parseInt(product).toString(4);
    }

    if (answerArithmeticSystem === "quinary") {
        answerArithmetic = parseInt(product).toString(5);
    }
    
    if (answerArithmeticSystem === "senary") {
        answerArithmetic = parseInt(product).toString(6);
    }

    if (answerArithmeticSystem === "septenary") {
        answerArithmetic = parseInt(product).toString(7);
    }
    
    if (answerArithmeticSystem === "octal") {
        answerArithmetic = parseInt(product).toString(8);
    }

    if (answerArithmeticSystem === "nonary") {
        answerArithmetic = parseInt(product).toString(9);
    }
    
    if (answerArithmeticSystem === "decimal") {
        answerArithmetic = parseInt(product).toString(10);
    }

    if (answerArithmeticSystem === "undecimal") {
        answerArithmetic = parseInt(product).toString(11);
    }
    
    if (answerArithmeticSystem === "duodecimal") {
        answerArithmetic = parseInt(product).toString(12);
    }

    if (answerArithmeticSystem === "tridecimal") {
        answerArithmetic = parseInt(product).toString(13);
    }
    
    if (answerArithmeticSystem === "tetradecimal") {
        answerArithmetic = parseInt(product).toString(14);
    }

    if (answerArithmeticSystem === "pentadecimal") {
        answerArithmetic = parseInt(product).toString(15);
    }
    
    if (answerArithmeticSystem === "hexadecimal") {
        answerArithmetic = parseInt(product).toString(16);
    }
}

function division() {
    quotient = parseInt(number1, base1) / parseInt(number2, base2);
    
    if (answerArithmeticSystem === "binary") {
        answerArithmetic = parseInt(quotient).toString(2);
    }

    if (answerArithmeticSystem === "ternary") {
        answerArithmetic = parseInt(quotient).toString(3);
    }
    
    if (answerArithmeticSystem === "quaternary") {
        answerArithmetic = parseInt(quotient).toString(4);
    }

    if (answerArithmeticSystem === "quinary") {
        answerArithmetic = parseInt(quotient).toString(5);
    }
    
    if (answerArithmeticSystem === "senary") {
        answerArithmetic = parseInt(quotient).toString(6);
    }

    if (answerArithmeticSystem === "septenary") {
        answerArithmetic = parseInt(quotient).toString(7);
    }
    
    if (answerArithmeticSystem === "octal") {
        answerArithmetic = parseInt(quotient).toString(8);
    }

    if (answerArithmeticSystem === "nonary") {
        answerArithmetic = parseInt(quotient).toString(9);
    }
    
    if (answerArithmeticSystem === "decimal") {
        answerArithmetic = parseInt(quotient).toString(10);
    }

    if (answerArithmeticSystem === "undecimal") {
        answerArithmetic = parseInt(quotient).toString(11);
    }
    
    if (answerArithmeticSystem === "duodecimal") {
        answerArithmetic = parseInt(quotient).toString(12);
    }

    if (answerArithmeticSystem === "tridecimal") {
        answerArithmetic = parseInt(quotient).toString(13);
    }
    
    if (answerArithmeticSystem === "tetradecimal") {
        answerArithmetic = parseInt(quotient).toString(14);
    }

    if (answerArithmeticSystem === "pentadecimal") {
        answerArithmetic = parseInt(quotient).toString(15);
    }
    
    if (answerArithmeticSystem === "hexadecimal") {
        answerArithmetic = parseInt(quotient).toString(16);
    }
}
    
    document.getElementById("answerArithmetic").value = answerArithmetic;   

}




