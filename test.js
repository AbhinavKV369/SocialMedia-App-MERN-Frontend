//call 
function sayHello(role){
    console.log(`${this.name} is a ${role}`);
}
const person = {name:"abhinav"};
sayHello.call(person,"developer");

//apply
function sayHello1(role,company){
     console.log(`${this.name} is a ${role} at ${company}`);
};
const person1 = {name:"Abhinav"};
sayHello1.apply(person1,["Mern Dev","Startup"]);

//bind

