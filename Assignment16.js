console.log("**********Program1************");
/*
Assignments on Inheritance
===================================
1. Basic Inheritance – Employee
Question
Create a Person class with a name property and a displayName() method.
Create an Employee class that extends Person and adds an employeeId.
Display the employee's name and ID.

*/

class Person{
    name;
    constructor(name){
        this.name=name;
    }
    displayName(){
        console.log(`Employee Name : ${this.name}`);
        
    }
}

class Employee extends Person{
    displayID(id){
        console.log(`Employee id is ${id}`);
        
    }
}

let e1= new Employee("Dinesh");
e1.displayID(101);
e1.displayName();


console.log("************program 2******************");
/*
2. super to Call Parent Method
Question
Create a Vehicle class with a start() method.
Create a Car class that extends Vehicle.
Override the start() method in Car, but also call the parent start() method using super.
*/

export class Vehical{

start(){
    console.log("Program Vehical from paraent class");
    
}

}


console.log("************program 3***************");
/*
3. E-Commerce Scenario
Question
Create a Product class with:
- product name
- price
- displayProduct() method
Create an ElectronicProduct class that extends Product and adds:
- warranty
Use super() to initialize the parent properties.
*/

 export class Product{
    productName;
    price;
    constructor(name,price){
        this.productName=name;
        this.price=price;
    }
    displayProduct(){
        console.log(`Product Name:${this.productName}\nPrice:${this.price}`);
        
    }
}


