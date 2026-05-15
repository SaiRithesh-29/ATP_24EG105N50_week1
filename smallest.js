// find smallest number in an array

let array=[3,2,4,56,3]

// assume first element is smallest
let small=array[0]

// loop through array to find smallest
for(let i=0;i<array.length;i++){
    // if current element is smaller, update small
    if(array[i]<small){
        small=array[i]
    }
}
console.log(small)