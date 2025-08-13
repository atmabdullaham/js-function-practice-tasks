/**
 * Task-3
Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
 */

function make_avg(num){
    const total_integer = num.length;
    let total = 0;
    for(n of num ){
        total = total+n;
    } 

    return total / total_integer;
}

const res1 = make_avg([10, 20, 30, 40])
console.log(res1);