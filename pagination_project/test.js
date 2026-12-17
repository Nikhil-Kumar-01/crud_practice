// Question: Given an array of numbers, count how many times each number appears.
// const arr = [1, 2, 3, 2, 4, 1, 2, 5];
// let result = {};
// for (let i = 0; i < arr.length; i++) {
//      let count = 0;
//     for (let j = 0; j < arr.length; j++) {
//         if (arr[i] === arr[j]) {
//             count++;
//         }
//     }
//     result[arr[i]] = count;
// }
// console.log(result);





// const users = [
//     { id: 1, name: "Amit", email: "amit@gmail.com" },
//     { id: 2, name: "Rahul", email: "rahul@gmail.com" },
//     { id: 3, name: "Amit", email: "amit@gmail.com" },
//     { id: 4, name: "Vikas", email: "vikas@gmail.com" }
// ];
// let result = [];
// for (let i = 0; i < users.length; i++) {
//     let found = false;
//     for (let j = 0; j < result.length; j++) {

//         if (users[i].email === result[j].email) {
//             found = true;
//             break;
//         }}
//     if (found === false) {
//         result.push(users[i]);
//     }
// }
// console.log(result);





// const users = [
//   { name: "Amit", role: "admin" },
//   { name: "Rahul", role: "user" },
//   { name: "Vikas", role: "admin" },
//   { name: "Neha", role: "manager" }
// ];

// let result = {};

// for (let i = 0; i < users.length; i++) {

//     let role = users[i].role;
//     let name = users[i].name;

//     if (result[role]) {
//         result[role].push(name);
//     } else {
//         result[role] = [name];
//     }
// }

// console.log(result);






// function nikhil() {
//     return new Promise((resolve, reject) => {

//         setTimeout(() => {
//             resolve({
//                 id: 1,
//                 name: "nikhil",
//                 email: "nikhil@gmail.com"
//             });
//         }, 2000);
//     });
// }

// async function result() {
//     let result = await nikhil();
//     console.log(result);
// }
// result();





// const arr1 = [1, 2, 3, 4, 5];
// const arr2 = [3, 4, 5, 6, 7];
// let result=arr1.filter(num => arr2.includes(num));

// console.log(result);