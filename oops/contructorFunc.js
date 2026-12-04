// function hello (name ){
//     console.log('helllo i am a funtion '`${name}`);
    
// }

function Person (name , age ){
   this.name = name
   this.age =age 
}

function Car(make,model){
    this.make = make
    this.model = model
}

let myCar = new Car("toyota" , "camry")

// console.log(myCar);

let myNewCar = new Car("tata" , "safari" , 'mers');
// console.log(myNewCar);


function Tea(type){
    this.type =type
    this.describe =function(){
        return `This is a cup of ${this.type}`
    }
}
let lemonTea = new Tea("Lemon tea")
// console.log(lemonTea.describe());


function Animal(species){
    this.species =species;
}

Animal.prototype.sound = function (){
    return `${this.species} make a sound daaah daah`
}

let human = new Animal("Human")
console.log(human.sound());

function Drink(name){
    if(!new.target){
        throw new Error("Drink error must be call with new.")
    }
    this.name =name
} 
let tea = new Drink ("Tea00")

