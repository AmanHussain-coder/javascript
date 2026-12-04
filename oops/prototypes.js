let computer ={cpu: 12 }
let computer1 = {
    screen:"HD",

    __proto__: computer,
}
let tomHardware = {}

// console.log(`computer` ,computer.__proto__);

console.log(computer1);


let genericCar ={tyre:4}

let Tesla = {
    driver : "AI",
}


Object.setPrototypeOf(Tesla, genericCar)

// console.log(`tesla` ,genericCar);

console.log(`tesla` , Object.getPrototypeOf(Tesla));
