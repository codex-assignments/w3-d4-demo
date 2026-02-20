"use strict";

let paragraphTag = document.getElementById("text-goes-here")

// Messy way:
// fetch("https://www.dnd5eapi.co/api/2014/ability-scores/cha").then(function (res) {
//     res.json().then(function (data) {
//         paragraphTag.innerText = data.desc[0];
//         console.log(data.desc[0]);
//     });

// });

// fetch("person.json").then(function (res) {
//     res.json().then(function (data) {
//         console.log(data);
//     })
// })

// New way:
// async function getData() {
//     const res = await fetch("person.json");
//     const data = await res.json();
//     console.log(data);
// }

// // getData()


async function getDnDData() {
    const res = await fetch("https://www.dnd5eapi.co/api/2014/ability-scores/cha");
    const data = await res.json();
    paragraphTag.textContent = data.desc[1]+" "+data.skills[0].name;
}

getDnDData()

// Loops
//"For loop"

let MyListOfFruits = [
    "apple","banana","cherry","pear",
]

for (let i = 0; i < MyListOfFruits.length; i = i + 1){
    console.log(MyListOfFruits[i]);
}

