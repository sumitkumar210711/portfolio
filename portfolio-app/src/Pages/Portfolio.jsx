import React from 'react';

const Portfolio = ({num = 20}) =>{

const isPrime = (n) =>{
if (n<2) return false;
for(let i=2;i<=n/2 ;i++ ){
  if(n%i===0) return false;
}
return true;
}

const primeNumbers = [];
for(let i=2;i<num;i++){
  if(isPrime(i)){
    primeNumbers.push(i);
  }
}

return (
  <div>
    <h2>Portfolio Page</h2>
    <p>Prime numbers less than {num} are: {primeNumbers.join(", ")}</p>
  </div>
);
}

export default Portfolio;



