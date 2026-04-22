let product={
    pname:"sugar",
    price:"35",
    description:"Madhur Sugar"
}

console.log(product);

//add the key 
product['weight']="1kg";
console.log(product);


//remove the key
delete product.weight;
console.log(product);


//For in loop
function getKey(){
    let KeyName=prompt("Enter Key");
    let valName=prompt("Enter Value");

    let bag={
        [KeyName]:valName
    };

    console.log(bag);
    
}

for(key in product)
{
    let str=`${key}=${product[key]}<br>`
    document.write(Str)
}

console.log(product.pname);



