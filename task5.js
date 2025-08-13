/**
 * Task-5
Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd
 */

function odd_even(integer_number){
if(integer_number % 2 !== 0){
    return "Odd"
}else{
    return "Even"
}

}

const odd_even_result1 = odd_even(11);
console.log(odd_even_result1);