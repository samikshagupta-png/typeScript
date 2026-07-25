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

type Teatype ="masala" | "ginger" | "lemon"
type Basechai ={tealeaves:number}
type extra = {masala :number}
type masalachai = Basechai&extra
const cup:masalachai ={
    tealeaves :2,
    masala:1
}
type user ={
    usernames:string;
    bio? :string;
}
const u1 :user ={usernames:"hitesh"}
const u2 :user ={usernames:"bio",bio:"hitesh.ai"}

type config = {
    readonly appname :string
    version:number
}
const cfg:config={
    appname:"xyz",
    version :1
}
// cfg.appname="abc" //Cannot assign to 'appname' because it is a read-only property

//objects
const chai ={
    name :"masalachai",
    price:20,
    ishot :true
}
let tea :{
    name:string;
    price:number;
    ishot:boolean;
}
// declaring the datatype
type tea ={
    name:string;
    price:number;
    ishot:boolean;
    ingredients:string[]
}
const u:tea ={
    name:"brew",
    price:120,
    ishot:true,
    ingredients:["a","c","d"]
}
type items ={name:string,quantity:number}
type Address = {street:string,pin:number}

// type Basicchaiinfo = pick <tea,"name" |"price" >;
// const chaiinfo : Basicchaiinfo = {
//     name :"lemon tea",
//     price :30
// }

//function 

function classs(type:String,capacity:number){
    console.log(`seat ${capacity} of ${type}`);

}
classs("XSE",120)
function makeorder(order:String){
    if (!order) return null
    return order
}
function logorder():void{
    console.log("order is ready");
}

// arrayenum
const flavours:string[]=["choclate","vanila","strawberry"]
const price:number[]=[200,400,700]
const rating : Array<number> = [4.5,5.0]

type recipe ={
    name:string;
    price:number

}
const menu:recipe[]=[
    {name:"cake",price:400},
    {name:"pie",price:40},
]

const table :number[][]=[
    [1,2,3],
    [4,5,6]
]
// tuples

let chaiTuples:[string,number];
chaiTuples =["masala",20]

let userInfo:[string,number,boolean];
// userInfo=["sam",100] //Type '[string, number]' is not assignable to type '[string, number, boolean]'.
  
userInfo=["sammy",99,true]

//enum
enum cupSize{
    small,
    medium,
    large
}
const size = cupSize.large
enum status{
    pending=100,
    served,//101
    cancelled//102
}
const enum level{
    Low =1,
    Medium=2,
    high=3
}
let t:[string,number] = ["chai",10]
t.push("extra")
//oops
class drinks {
    flavour:string;
    price:number
    constructor(flavour:string,price:number){
        this.flavour=flavour
        this.price=price
    }
}
const masala=new drinks("shake",200)
masala.flavour="spice"
//access modifiers
class cakes{
    public flavours:string="redvelvet"
    private secretingridients = "cardamon"
    protected shapName ="cakeshop"
    reveal(){
        return this.secretingridients
    }
}
class shop{
    protected shopName="shopy"
}
class Branch extends shop{
    getName(){
        return this.shopName
    }
}
class heater{
    heat(){}
}
class chaimaker{
    constructor(private heater:heater){}
    make(){
        this.heater.heat
    }
}
 //interface
 interface drink{
    flavour:string
    price :number
 }
 const smoothie:drink ={
    flavour:"vanila",
    price:30,
 }
 interface shops{
    readonly id :number,
    name:string
 }
 const sa :shops = {id:1,name:"choclate"}

//generics
function wrapInArray<T>(item:T):T[]{
    return[item]
}
wrapInArray("welcome")
wrapInArray(25)
wrapInArray({flavour:"vanila"})

function pair<A,B>(a:A,b:B):[A,B]{
    return[a,b]
}
pair("abc",20)

