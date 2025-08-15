
function sumOfNumber(numbers){
    let sum = 0;
    for(const number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum;
}
const numbs = [65, 743, 88, 78, 838];
const sum = sumOfNumber(numbs);
console.log('Sum of number is sum', sum);