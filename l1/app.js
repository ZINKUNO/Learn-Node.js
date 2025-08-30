//function statement 
function greet(){
    console.log("hello world!");
}
greet();
//function are first  class
function main(fn){// we can also pass function as an argument
    fn();
}
main(greet);
//function expression
const fn=function(){
    console.log("function expression");
}
fn();

//use function expression on the fly
main(function(){
    console.log("my name is arpit");
});
