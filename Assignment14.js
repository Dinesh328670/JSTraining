//Assignments On function 
console.log("************Program1*****************");
/*
1. Calculate Test Score 
Create a function calculateScore() that accepts three marks 
and returns the total score. 
Requirements: 
• Accept three numbers as parameters.  
• Calculate the total.  
• Return the result.  
• Call the function and print the result. 

*/
/**
 * 
 * @param {number} num1 
 * @param {number} num2 
 * @param {number} num3 
 */
function calculateScore(num1, num2, num3) {

    let result = num1 + num2 + num3;
    return result;
}
console.log(calculateScore(60, 80, 50));

console.log("************Program2*****************");
/*
2. Check Test Status 
Create a function checkTestStatus() that accepts a test score. 
Rules: 
• Score >= 40 → "PASS"  
• Score < 40 → "FAIL" 

*/
/***
 * 
 * @param {number} score
 */
let checkTestStatus = function (score = "Enter valid Number") {
    if (score >= 40) {
        console.log(`Above ${score} - Pass`);

    }
    else if (score < 40) {
        console.log(`Below ${score} - Fail`);

    }
    else {
        console.log("Invalid", score);

    }

}
checkTestStatus(45);

console.log("************Program3*****************");
/*
3.Validate Username 
Create a function validateUsername(username). 
Rules: 
• Username must not be empty.  
• Username must contain at least 5 characters.  
• Return true if valid.  
• Return false otherwise. 

*/
/**
 * 
 * @param {string} username 
 */

//i'm using Arroy function => i have only one parameter so i'm not using ()

let valideUsername = username => {
    if (username.length != 0) {
        if (username.length >= 5) {
            console.log("Username successfully 5 character entrolled :\n" + username);
            return true;
        }
        else {
            console.log("Please Enter minimum 5 character...." + username);
            return false;
        }
    }
    else {
        console.log("Please enter username...");

    }

}
console.log(valideUsername("Dinesh"));


console.log("************Program4*****************");
/*

4.Validate Login Credentials 
Problem Statement: 
Create a JavaScript function validateLogin() that accepts a 
username and password. The function should validate the 
credentials and return whether the login is successful or 
unsuccessful. 
Requirements: 
• Accept username and password as parameters.  
• Consider "admin" as the valid username.  
• Consider "admin123" as the valid password.  
• Return "Login Successful" when both are correct.  
• Otherwise, return "Invalid Username or Password". 
*/
/**
 * 
 * @param {string} username 
 * @param {string} password 
 */
let validateLogin = function (username, password) {
    if ((username === "admin") && (password === "admin123")) {
        console.log(`Username: ${username}\nPassword: ${password}`);

        return "Login Successful"
    }
    else {
        console.log(`Username: ${username}\nPassword: ${password}`);
        return "Invalid Username or Password"
    }
}
console.log(validateLogin("admin", "admin@123"));

console.log("************Program 5*****************");
/*

5.Validate Password 
Problem Statement: 
Create a function validatePassword() that accepts a 
password and validates it based on the following 
conditions: 
• Password must contain at least 8 characters.  
• Password must not be empty.  
• Password must contain at least one number.  
The function should return true if the password is valid; 
otherwise, return false. 

*/
/**
 * 
 * @param {string} password 
 */
let validatePassword = password => {
    if (password.length != 0) {
        if (password.length >= 8) {
            if (/[0-9]/.test(password)) {
                console.log(`Password is :${password}`);
                return "Password is valid";
            }
            else {
                console.log(`Password is :${password}`);
                return "Password is Invalid";
            }

        }
        else {
            console.log(`Password is :${password}`);
            return "Password is must more than 8 character";
        }
    }
    else {
        console.log(`Password is :${password}`);
        return "Please Enter valid Password";
    }
}

console.log(validatePassword("Dinesh1234"));

console.log("********Program 6***************");
/*
6.Browser Test Using Callback 
Problem Statement: 
Create a function runBrowserTest() that accepts a browser 
name and a callback function. 
The function should simulate executing a test on the 
specified browser and pass the browser name and test 
result to the callback. 
Requirements: 
• Accept browser and callback.  
• Execute the test for the specified browser.  
• Pass the browser name and test result to the callback.  
• Display the result. 

*/

/*
let edgeBrowser = (browserName, testCase) => {
    console.log(`Accept 12345the browser ${browserName}`);
    console.log(`TestCase Status:${testCase}`);

}

let firefoxBrowser = (browserName, testCase) => {
    console.log(`Accept the browser ${browserName}`);

    console.log(`TestCase Status:${testCase}`);
}
let safariBrowser = (browserName, testCase) => {
    console.log(`Accept the browser ${browserName}`);

    console.log(`TestCase Status:${testCase}`);
}
*/
let chromeBrowser = (browserName, testCase) => {
    console.log(`Accept the browser ${browserName}`);
    console.log(`TestCase Status:${testCase}`);

}


let browserCheck = (browserName, calBack) => {
    switch (browserName) {
        case "chrome":
            calBack(browserName,"Passed");
            break;
        case "firefox":
            calBack(browserName,"Passed");
            break;
        case "edge":
            calBack(browserName,"Passed");
            break;
        case "safari":
            calBack(browserName,"failed")
            break;
        default:
            console.log("Please Enter valid Browser Name");
            break


    }
}

browserCheck("safari", chromeBrowser);

console.log("**********program 7***********");

/*

7.Display Browser Names Using forEach() 
Problem Statement: 
Create an array containing the following browser names: 
Chromium 
Firefox 
WebKit 
Use the forEach() method to display: 
Executing test on Chromium 
Executing test on Firefox 
Executing test on WebKit 
Requirements: 
• Use forEach().  
• Pass a callback function to forEach().  
• Do not use a traditional for loop. 
*/

let broweserTest1=['Chromium','Firefox','webkit'];

broweserTest1.forEach((value)=>{
    console.log("Executing test on :"+value);
})
//console.log(result);


console.log("**********program 8***********");
/*

8.Calculate Final Prices Using map() 
Problem Statement: 
Create an array containing product prices: 
1000, 2000, 3000, 4000 
Use the map() method with a callback function to calculate 
the price after adding 18% GST. 
The function should return a new array containing the 
updated prices. 
Expected Output: 
[1180, 2360, 3540, 4720] 

*/

console.log(1000*18/100);
let price=[1000,2000,3000,4000]
let result=price.map((value)=>{
    let persontage=(value*18/100)+value;
    
    return persontage
})
console.log(result);

console.log("**********program 9***********");
/*

9.Filter Failed Test Cases 
Problem Statement: 
Create an array of test case objects containing the test 
name and test status. 
Example: 
[  
{ name: "Login Test", status: "PASS" }, 
{ name: "Search Test", status: "FAIL" }, 
{ name: "Checkout Test", status: "PASS" }, 
{ name: "Payment Test", status: "FAIL" } 
] 
Use the filter() method with a callback function to return 
only the failed test cases.
*/

let loginTest=
    [  
{ name: "Login Test", status: "PASS" }, 
{ name: "Search Test", status: "FAIL" }, 
{ name: "Checkout Test", status: "PASS" }, 
{ name: "Payment Test", status: "FAIL" } 
] 

let testRes=loginTest.filter((value,a,array)=>{
    
return value.status ==="FAIL";
})
console.log(testRes);







