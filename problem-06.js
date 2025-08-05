/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var persents = 1 + (5/100);

var currentSalary = startingSalary;
for(i = 1; i <= experience; i++){
    currentSalary =  currentSalary * persents;
    
}
 console.log(currentSalary.toFixed(2));





