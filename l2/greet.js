function greet(a,b){
    console.log("hello world!",a,b);
}
greet(20,30);
function sub(a,b){
    const  result=a>b ? a-b :b-a;
    return result;
}
// module.exports=greet;//only module.exports return {}
module.exports={
    greet,sub 
}