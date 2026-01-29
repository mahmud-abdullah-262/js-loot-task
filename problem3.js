let odd = 81;
let sum = 0;

while(odd <= 131){
  if(odd % 2 === 1){
    sum += odd;
  }
  odd++;
}
console.log('from 81 to 131, all the odd numbers Total is:', sum)

let even = 206
let totul = 0;

while (even <= 311){
  if(even % 2 === 0){
    totul += even; 
  }
  even++
}

console.log('from 206 to 311, all the even numbers Total is:', totul)