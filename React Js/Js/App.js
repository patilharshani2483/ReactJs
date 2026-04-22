// const add=(a,b)=>{
//     return a+b;
// }

// k=add(10,20);
// console.log(k);



// const square=(a)=>{
    
//     return a*a;

    
// }

// m=square(2,2);
// console.log(m);


//using callback

const add=(a,b,callback)=>{
    callback(a+b);
}


const square=(m,callback)=>{
    callback(m*m);
}

const cube=(k,callback)=>{
    callback(k*k*k);
}

//addition hoga usaka squure hoga phir usaka cube hoga direct output
add(10,20,(result)=>{
    square(result,(sq)=>{
        cube(sq,(c)=>{
            console.log(c);
            
        });
    });
})