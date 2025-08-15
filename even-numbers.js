// function evenNumbers(numbers){
//     const evens = [];
//     for(const number of numbers){
//         if(number % 2 === 0){
//             console.log(number);
//             evens.push(number);
//             }
            
//         }
//      return evens;   
// }
    

// const numbs = [ 23, 34, 44, 53, 344];
// const evens = evenNumbers(numbs);
// console.log('give me even numbers', evens);



function sumOfEvenNumbers(numbers){
    let sum = 0;
    for(const number of numbers){
        if(number % 2 === 0){
            console.log(number);
            sum = sum + number;
            
        }
    }
    return sum;
}
const numbers = [634, 746, 37, 66, 44, 678];
const sum = sumOfEvenNumbers(numbers);
console.log('sum of even number is: ', sum);
