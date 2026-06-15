const accountId = 1234567890;
let accountName = "John Doe";
var accountBalance = 1000.50;

 accountName = "Jane Smith"; // Reassigning the value of accountName
 var accountBalance = 2000.75; // Reassigning the value of accountBalance
//const accountId = 9876543210; // This will cause an error because accountId is a constant

console.table({ accountId, accountName, accountBalance });