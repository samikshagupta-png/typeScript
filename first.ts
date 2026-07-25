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

const inputElement = document.getElementById("username")as HTMLInputElement;
// any and unknown

let value:any
value ="chai"
value =[1,2,3]
value = 2.5
value.toUpperCase()

let newvalue :unknown
newvalue ="chai";
newvalue = 2.5;
if (typeof newvalue ==="string"){
    newvalue.toUpperCase();
}

// try catch(error handling)
try{

}catch(error){
    if (error instanceof Error){
        console.log(error.message);
    }
    console.log("error",error);
    
}



//making and declaring type 

type student1 = {type:"topper";marks:90};
type student2 = {type :"average"; marks:60};
type student3 = {type:"poor";marks:40};

type student = student1 | student2 | student3

function studentmark(Type : student){
    switch (Type.type){
        case "topper":
            return `student1`
            break;
        case "average":
            return `student2`
            break;
        case "poor":
            return `student3`
            break;
        default:
            break;

    }

}


