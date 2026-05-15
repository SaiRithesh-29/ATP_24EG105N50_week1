// function to find biggest of three numbers

let result=function(a,b,c){
    let big=a  // assume a is biggest

    // check if b is bigger than current biggest
    if(b>a){
        big=b
    }
    // check if c is bigger than current biggest
    if(c>a){
        big=c
    }
    return big  // return the biggest number
}

// call function with values 3, 2, 5
let res=result(3,2,5)
console.log(res)