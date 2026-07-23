"use strict";
function greet(person) {
    return `hello ${person}, welcome in typescript`;
}
const username = "samiksha";
console.log(greet(username));
let drink = "water";
let cups = Math.random() > 0.5 ? 10 : '5';
let Channelname = "youtube";
Channelname = "u";
let response = "42";
let numericlength = response.length;
let BookString = '{"name":"who moved my cheese"}';
let BookObject = JSON.parse(BookString);
console.log(BookObject);
function getchai(kind) {
    if (typeof kind === 'string') {
        return `Making ${kind} chai...`;
    }
    return `chai order :${kind}`;
}
