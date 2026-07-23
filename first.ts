// function for greet
function greet(person : string): string{
    return `hello ${person}, welcome in typescript`


}
const username: string ="samiksha";
console.log(greet(username));

// defining variables
let drink = "water";
let cups = Math.random() >0.5 ? 10 : '5';

let Channelname :string = "youtube";
Channelname = "u";

let response: any = "42";
let numericlength:number = (response as String).length;
type Book = {
    name:string;
};
let BookString = '{"name":"who moved my cheese"}';
let BookObject = JSON.parse(BookString) as Book;
console.log(BookObject);

//
