console.log("***********Program 1**************");
/*
Assignments On Encapsulation
------------------------------
1. Student Record System  
Problem Statement:  
Create a Student class that uses encapsulation to protect its data. The 
class should have the following  
private fields:  
• name (String)  
• rollNumber (int)  
• grade (char)  
Provide appropriate getter and setter methods to access and modify 
the values. Also, create method  
that:  
• Creates a new student object  
• Sets the data using setters  
• Displays the data using getters  
and test it in separate class 

*/

class Student {
    #name;
    #rollNumber;
    #grade;
    constructor(name, rollnumber, grade) {
        this.#rollNumber = rollnumber;
        this.#name = name;
        this.#grade = grade;

    }
    getStudentData() {
        console.log(`Student Roll NO: ${this.#rollNumber}\nStudent Name: ${this.#name}\nStudent Grade: ${this.#grade}`);


    }
    setStudentData(roll, name, grade) {
        this.#rollNumber = roll;
        this.#name = name;
        this.#grade = grade;

    }

}
let s1 = new Student(101, "Akila", "A");
s1.getStudentData();
let s2 = new Student(102, "DINESH", "D");
s2.getStudentData();
s2.setStudentData(100, "AKIL", "S");
s2.getStudentData();
console.log("***********Program 2**************");
/*
2. Online Shopping – Product Class 
Problem Statement 
Build a JavaScript class Product that stores the following product 
details: 
• productId – number 
• productName – string 
• price – number 
• quantityInStock – number 
Requirements 
1. All fields must be private using JavaScript private fields (#). 
2. Provide public getters and setters for all fields. 
3. Add validation to the setters: 
o price must be greater than 0. 
o quantityInStock must be 0 or greater. 
4. productName should not be empty. 
5. Create an object of the Product class. 
6. Use the public setters to set or modify product details. 
7. Use the public getters to retrieve and display product details. 
8. Try accessing a private field directly from outside the class and 
observe what happens. 
*/

class Product {
    #prodctId;
    #productName;
    #price;
    #quantityInStock;
    constructor(id, name, price, quantity) {
        this.#prodctId = id;
        this.#productName = name;
        this.#price = price;
        this.#quantityInStock = quantity;
    }
    getProduct() {
        console.log(`Product ID:${this.#prodctId}\nProductName:${this.#productName}\nprice:${this.#price}\nQuantity: ${this.#quantityInStock}`);


    }
    setProduct(id, name, price, quantity) {
        this.#prodctId = id;
        if ((price > 0) && (quantity > 0)) {
            this.#price = price;
            this.#quantityInStock = quantity;
        }
        if (name.length > 0) {
            this.#productName = name;
        }
    }
}
let p1 = new Product(101, "Remote", 200, 1);
p1.getProduct();
p1.setProduct(102, "battery", 400, "a");
p1.getProduct();



console.log("***************program 3****************");

/*
Problem 3: Bank Account 
Create a BankAccount class. 
Requirements: 
• Create a private variable #balance.  
• Create methods:  
o deposit(amount)  
o withdraw(amount)  
o getBalance()  
• The balance should not be directly accessible from outside the 
class.  
• Prevent withdrawal if the amount is greater than the available 
balance 

*/

class BankAccount {
    #balance;
    constructor(balance) {
        this.#balance = balance
    }
    deposit(amount) {
        if (typeof amount === "number") {
            let totalBal = amount + this.#balance;
            this.#balance = totalBal;
            console.log(`Total Balance: ${totalBal}`);
        }
        else {
            console.log("Please Enter valid Amount");

        }

    }
    withdraw(amount) {
        if (typeof amount === "number") {
            if (this.#balance > amount) {
                let remainBal = this.#balance - amount;
                this.#balance = remainBal;
                console.log(`Total Remaining Balance :${remainBal}`);

            }
            else {
                console.log("Your withdraw Amount grater than balace amount ....please check....");

            }
        }
    }
    getBalance() {
        this.withdraw()
        console.log("Total Available Balance" + this.#balance);


    }
    setBalance(balance) {
        this.#balance = balance;
    }
}

let b1 = new BankAccount(50000);
b1.deposit(5000);
b1.withdraw(20000);
b1.getBalance();
b1.setBalance(100000);
b1.deposit(5000);
b1.withdraw(20000);
b1.getBalance();

console.log("*************Program 4***********");
/*
Problem 4: Student Marks 
Create a Student class. 
Requirements: 
• Private property: #marks  
• Method: setMarks(marks)  
• Method: getMarks()  
• Marks must be between 0 and 100.  
• Invalid marks should not be stored.

*/

class StudentMarrks {
    #marks;
    constructor(mark) {
        this.#marks = mark;
    }
     getMark() {

        
            console.log(`Student Mark : ${this.#marks}`);


    }
    SetMark(mark) {
        
            if ((typeof mark == "number") && (mark > 0)) {
            this.#marks = mark;

        }
        else {
            console.log(`Please Enter valid Mark : ${mark}`);
        }

        
    }
   

}
let ss1 = new StudentMarrks(50);
//ss1.SetMark(40);
ss1.getMark();
ss1.SetMark("AS");
ss1.getMark();
ss1.SetMark(10)
ss1.getMark()
