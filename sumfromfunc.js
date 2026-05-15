// function to calculate sum of array

let result=function(arr){
    let sum=0  // start with 0

    // add each element to sum
    for(let i=0;i<arr.length;i++){
        sum=sum+arr[i]
    }
    return sum  // return final sum
}

// call function with array [10,20,30]
let res=result([10,20,30])
console.log(res)