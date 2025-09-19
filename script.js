var a = 5;
let b = "hello";
const c = 15;

console.log(a, b, c);

let age = 5;
if (age >= 15) {
          console.log("Adult");

} else {
          console.log("Minor");
}

for (let i = 0; i < 5; i++) {
          console.log(i);
}

while (age < 30) {
          console.log("still young");
          age++;
}

nums = [1, 2, 3, 4, 5];
nums.forEach(num => console.log(num));

console.log(nums.map(num => num * 2));
console.log(nums.filter(num => num % 2 == 0));
console.log(nums.reduce((acc,num)=> acc+num,0));

try {
          throw new Errror("An error occured");
}
catch (e) {
          console.error(e.message);
}
finally {
          console.log('Execution is complted');
}

function greet(name) {
          console.log('hello,${name}!');
}
greet("Alice");

let person='hello{name}',welcome;
console.log('${person},welcome to the platform!');

//arrow function
const add=(x,y)=>x+y;
console.log(add(3,4));

//schedulers
setTimeout(function() {
          console.log("This runs after 3 seconds");
},3000);

setInterval(function () {
          console.log("This runs every 5 seconds");
},2000);

//callback funnction

function doHomework(subject,callback) {
          console.log('starting my ${subject}homework.');
          callback();
}
doHomework('math',function() {
          console.log('finished my homework')
});

