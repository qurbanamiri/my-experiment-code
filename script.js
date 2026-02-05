//first question's ansower
function count() {
    console.log(10 + 5)
    
};
count();

  
// secont question's ansower
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let add = 0;
for(let i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 === 0){
        add += numbers[i];
    };
}
console.log(add)


// third question's ansower
let students = {
    name : "Qrbn",
    age : 25,
    courses : ['science', 'math', 'weedsControl']

}
function update() {
    students.university = 'kabul';
    console.log(students)
};
update();
