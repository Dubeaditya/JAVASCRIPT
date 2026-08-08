console.log("Hello Aditya ");
function sayEvening(){
    console.log("Good Evening ..");
}
function sayMorning(){
    console.log("Good Morning ..")
    sayEvening();
}

//Defining the concept of Call Stack 
sayMorning();




//Calling function one , two and three Stacks ...
function one(){
    return 1 ;
}
function two(){
    return one() + one() ;
}
function three(){
    let ans = two() + one() ;
    console.log(ans);
}

three();


//JS is a Single threaded language . It can only execute only one task at a time . It haas a single call stack ...
setTimeout(() =>{
    console.log("Aditya Dubey is a good Software Developer ");
}, 2000);
setTimeout(() => {
    console.log("Working in MNC ");
}, 3000);
console.log("During his 4th year he got selectedin 4-5 Company as SDE ...");



//Changing the color of h1 heading using setTimeout() function changeColor() : 
// let h1 = document.querySelector("h1");

// function changeColor(color , delay){
//     setTimeout(()=>{
//         h1.style.color = color ;
//     }, delay);
// }
// changeColor("red", 1000);
// changeColor("green", 2000);
// changeColor("blue", 3000);

//Another way of writing using Nesting Callback :
let h1 = document.querySelector("h1");

function changeColor(color , delay , nextColorChange ){
    setTimeout(() => {
        h1.style.color = color ;
        if (nextColorChange){
            nextColorChange();
        }
    }, delay);
}

changeColor("red", 1000, () => {
    changeColor("green", 1000, () => {
        changeColor("blue", 1000, () => {
            changeColor("yellow", 1000);
        });
    });
});