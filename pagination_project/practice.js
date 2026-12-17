// const numbers = [1, 260, 3, 5, 5, 7];
//           let result= numbers.filter((numbers)=> numbers %2==0);
//           console.log(result);
// Expected Output: [2, 4, 6, 8, 10]


// const numbers = [1, 2, 3, 4, 40];
// let result=numbers.map((numbers) => numbers * 2);
// console.log(result)
// Expected Output: [2, 4, 6, 8, 10]


// const numbers = [10, 20, 30, 40];
// let result =numbers.reduce((total, sum) =>{
// return total+sum;
// })
// console.log(result);
// // Expected Output: 100




//Reduce()
// const products = [
//     { name: "Laptop", price: 40000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Keyboard", price: 2000 },
//     { name: "Mouse", price: 1000 }
// ];

// let result =products.reduce((total, sum) =>{
//     return total + sum.price;
// },0); 
// console.log(result);




//filter()
// const students = [
//     { name: "Amit", marks: 45 },
//     { name: "Rahul", marks: 75 },
//     { name: "Priya", marks: 90 },
//     { name: "Neha", marks: 55 }
// ];
//  let result= students.filter((students)=> students.marks > 60);
//          console.log(result);




// const employees = [
//     { name: "Amit", salary: 20000 },
//     { name: "Rahul", salary: 30000 },
//     { name: "Priya", salary: 25000 }
// ];
// let result=employees.map((employees) => {
//     return employees.salary +(employees.salary *10 /100)
// });
// console.log(result) 



// function outer(){
//     let a=10;
//     function  inner(){
//         console.log(a)
//     }
//     inner();
// }
// outer()


// function outer() {
//     let a = 10;
//     function inner() {
//         console.log(a);
//     }
//     return inner;
// }
// let result = outer();
// result();


// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     }
// }
// const result=counter();

// console.log(result()); 
// console.log(result()); 
// console.log(result()); 
// console.log(result()); 
