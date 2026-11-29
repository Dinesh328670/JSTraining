import { Vehical, Product} from "./Assignment16.js";

class Car extends Vehical{
     start(){
        console.log("Program Executed in Child class Car");
        
    }
    price(){
        console.log("One Laks Rupees");
        
    }
    display(){
        super.start();
    }
}

let c1=new Car();
c1.start();//child class //in
c1.display();//paraent class start//inherited

class ElectronicProduct extends Product{
    constructor(name,price){
        super(name,price);
    }
    ElectronicProduct(){
        super.displayProduct();

    }

}

let p1= new ElectronicProduct("Bike",10000)
p1.displayProduct();

