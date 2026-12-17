// function abc() {
// return new Promise((resolve, reject) => {
// setTimeout(() => {
//             resolve({
//                 id:1,
//                 name:"nikhil",
//                 email:"nikhil@gmail.com"
//             });
//         }, 5000);
//     });
// }
// async function result() {
//     let result = await abc();
//     console.log(result);
// }
// result();






const users = [
    { id: 1, name: "Amit", email: "amit@gmail.com" },
    { id: 2, name: "Rahul", email: "rahul@gmail.com" },
    { id: 3, name: "Amit", email: "amit@gmail.com" },
    { id: 4, name: "Vikas", email: "vikas@gmail.com" }
];

let uniqueEmails = new Set();

let result = users.filter((user) => {
    if (uniqueEmails.has(user.email)) {
        return false;
    } else {
        uniqueEmails.add(user.email);
        return true;
    }
});

console.log(result);