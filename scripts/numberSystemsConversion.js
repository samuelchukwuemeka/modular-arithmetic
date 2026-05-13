// Copyright 2017 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// www.modular-arithmetic.appspot.com
// www.chukwuemeka-samuel.appspot.com

"use strict";

// Number Systems Conversions

document.getElementById("conversion").addEventListener("submit", conversion);

function conversion(event) {
    event.preventDefault();
    event.stopPropagation();

    var fromBase = parseFloat(document.getElementById("fromBase").value, 10) || 0,
        fromNumberBase = document.getElementById("fromNumberBase").value,
        toNumberBase = document.getElementById("toNumberBase").value,
        toBase;
        

    
    if (fromNumberBase === "binary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 2).toString(2); 
       }
       else if (fromNumberBase === "binary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 2).toString(3);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 2).toString(4);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 2).toString(5);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 2).toString(6);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 2).toString(7);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 2).toString(8);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 2).toString(9);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 2).toString(10);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 2).toString(11);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 2).toString(12);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 2).toString(13);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 2).toString(14);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 2).toString(15);
       }
       else if (fromNumberBase === "binary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 2).toString(16);
       }

       
       if (fromNumberBase === "ternary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 3).toString(2); 
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 3).toString(3);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 3).toString(4);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 3).toString(5);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 3).toString(6);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 3).toString(7);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 3).toString(8);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 3).toString(9);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 3).toString(10);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 3).toString(11);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 3).toString(12);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 3).toString(13);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 3).toString(14);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 3).toString(15);
       }
       else if (fromNumberBase === "ternary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 3).toString(16);
       }
       
       
       if (fromNumberBase === "quaternary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 4).toString(2); 
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 4).toString(3);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 4).toString(4);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 4).toString(5);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 4).toString(6);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 4).toString(7);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 4).toString(8);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 4).toString(9);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 4).toString(10);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 4).toString(11);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 4).toString(12);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 4).toString(13);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 4).toString(14);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 4).toString(15);
       }
       else if (fromNumberBase === "quaternary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 4).toString(16);
       }
       
       
       if (fromNumberBase === "quinary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 5).toString(2); 
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 5).toString(3);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 5).toString(4);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 5).toString(5);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 5).toString(6);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 5).toString(7);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 5).toString(8);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 5).toString(9);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 5).toString(10);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 5).toString(11);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 5).toString(12);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 5).toString(13);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 5).toString(14);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 5).toString(15);
       }
       else if (fromNumberBase === "quinary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 5).toString(16);
       }
       
       
       if (fromNumberBase === "senary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 6).toString(2); 
       }
       else if (fromNumberBase === "senary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 6).toString(3);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 6).toString(4);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 6).toString(5);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 6).toString(6);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 6).toString(7);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 6).toString(8);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 6).toString(9);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 6).toString(10);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 6).toString(11);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 6).toString(12);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 6).toString(13);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 6).toString(14);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 6).toString(15);
       }
       else if (fromNumberBase === "senary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 6).toString(16);
       }
       
       
       if (fromNumberBase === "septenary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 7).toString(2); 
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 7).toString(3);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 7).toString(4);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 7).toString(5);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 7).toString(6);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 7).toString(7);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 7).toString(8);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 7).toString(9);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 7).toString(10);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 7).toString(11);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 7).toString(12);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 7).toString(13);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 7).toString(14);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 7).toString(15);
       }
       else if (fromNumberBase === "septenary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 7).toString(16);
       }
       
       
       if (fromNumberBase === "octal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 8).toString(2); 
       }
       else if (fromNumberBase === "octal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 8).toString(3);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 8).toString(4);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 8).toString(5);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 8).toString(6);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 8).toString(7);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 8).toString(8);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 8).toString(9);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 8).toString(10);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 8).toString(11);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 8).toString(12);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 8).toString(13);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 8).toString(14);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 8).toString(15);
       }
       else if (fromNumberBase === "octal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 8).toString(16);
       }
       
       
       if (fromNumberBase === "nonary" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 9).toString(2); 
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 9).toString(3);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 9).toString(4);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 9).toString(5);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 9).toString(6);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 9).toString(7);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 9).toString(8);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 9).toString(9);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 9).toString(10);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 9).toString(11);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 9).toString(12);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 9).toString(13);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 9).toString(14);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 9).toString(15);
       }
       else if (fromNumberBase === "nonary" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 9).toString(16);
       }
       
       
       if (fromNumberBase === "decimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 10).toString(2); 
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 10).toString(3);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 10).toString(4);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 10).toString(5);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 10).toString(6);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 10).toString(7);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 10).toString(8);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 10).toString(9);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 10).toString(10);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 10).toString(11);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 10).toString(12);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 10).toString(13);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 10).toString(14);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 10).toString(15);
       }
       else if (fromNumberBase === "decimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 10).toString(16);
       }
       
       
       if (fromNumberBase === "undecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 11).toString(2); 
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 11).toString(3);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 11).toString(4);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 11).toString(5);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 11).toString(6);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 11).toString(7);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 11).toString(8);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 11).toString(9);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 11).toString(10);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 11).toString(11);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 11).toString(12);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 11).toString(13);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 11).toString(14);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 11).toString(15);
       }
       else if (fromNumberBase === "undecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 11).toString(16);
       }
       
       
       if (fromNumberBase === "duodecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 12).toString(2); 
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 12).toString(3);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 12).toString(4);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 12).toString(5);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 12).toString(6);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 12).toString(7);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 12).toString(8);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 12).toString(9);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 12).toString(10);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 12).toString(11);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 12).toString(12);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 12).toString(13);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 12).toString(14);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 12).toString(15);
       }
       else if (fromNumberBase === "duodecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 12).toString(16);
       }
       
       
       if (fromNumberBase === "tridecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 13).toString(2); 
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 13).toString(3);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 13).toString(4);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 13).toString(5);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 13).toString(6);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 13).toString(7);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 13).toString(8);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 13).toString(9);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 13).toString(10);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 13).toString(11);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 13).toString(12);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 13).toString(13);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 13).toString(14);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 13).toString(15);
       }
       else if (fromNumberBase === "tridecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 13).toString(16);
       }
       
       
       if (fromNumberBase === "tetradecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 14).toString(2); 
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 14).toString(3);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 14).toString(4);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 14).toString(5);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 14).toString(6);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 14).toString(7);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 14).toString(8);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 14).toString(9);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 14).toString(10);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 14).toString(11);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 14).toString(12);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 14).toString(13);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 14).toString(14);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 14).toString(15);
       }
       else if (fromNumberBase === "tetradecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 14).toString(16);
       }
       
       
       if (fromNumberBase === "pentadecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 15).toString(2); 
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 15).toString(3);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 15).toString(4);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 15).toString(5);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 15).toString(6);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 15).toString(7);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 15).toString(8);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 15).toString(9);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 15).toString(10);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 15).toString(11);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 15).toString(12);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 15).toString(13);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 15).toString(14);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 15).toString(15);
       }
       else if (fromNumberBase === "pentadecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 15).toString(16);
       }
       
       
       if (fromNumberBase === "hexadecimal" && toNumberBase === "binary") {
               toBase = parseInt(fromBase, 16).toString(2); 
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "ternary"){
                toBase = parseInt(fromBase, 16).toString(3);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "quaternary"){
                toBase = parseInt(fromBase, 16).toString(4);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "quinary"){
                toBase = parseInt(fromBase, 16).toString(5);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "senary"){
                toBase = parseInt(fromBase, 16).toString(6);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "septenary"){
                toBase = parseInt(fromBase, 16).toString(7);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "octal"){
                toBase = parseInt(fromBase, 16).toString(8);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "nonary"){
                toBase = parseInt(fromBase, 16).toString(9);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "decimal"){
                toBase = parseInt(fromBase, 16).toString(10);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "undecimal"){
                toBase = parseInt(fromBase, 16).toString(11);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "duodecimal"){
                toBase = parseInt(fromBase, 16).toString(12);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "tridecimal"){
                toBase = parseInt(fromBase, 16).toString(13);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "tetradecimal"){
                toBase = parseInt(fromBase, 16).toString(14);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "pentadecimal"){
                toBase = parseInt(fromBase, 16).toString(15);
       }
       else if (fromNumberBase === "hexadecimal" && toNumberBase === "hexadecimal"){
                toBase = parseInt(fromBase, 16).toString(16);
       }
                       
      document.getElementById("toBase").value = toBase;

}
        