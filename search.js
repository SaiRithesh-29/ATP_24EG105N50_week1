// linear search - find if element exists in array

let number=function(numbers,key)
{
    // loop through array
    for(let i=0;i<numbers.length;i++)
    {
        // if key matches element, return index
        if(key===numbers[i])
        {
            return i;
        }
        // if not matched, return not found
        else{
            return "Not Found";
        }
    }
}

// array to search in
let array=[2,4,6,8,10];
// value to search
let key=7;

// call search function
let final=number(array,key);
console.log(final);