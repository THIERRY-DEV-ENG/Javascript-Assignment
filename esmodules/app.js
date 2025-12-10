import { searchById, searchByName, filterByAge } from "./search.js";
console.log("Search ID 1:", searchById(1));
console.log("Search ID 99:", searchById(99));

console.log("Search name 'joLiVeT':", searchByName("joLiVeT"));

console.log("Students age ≥ 21:", filterByAge(21));

