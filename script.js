let randomColor = document.querySelector('.randomColor');
let applyColor = document.querySelector('.applyColor');
let inputBox = document.querySelector('#inputBox');
let currColor = document.querySelector('.currColor');
let currColorVal = document.querySelector('.currColorVal');
let container = document.querySelector('.container')

let changeColor = (color)=>{
    container.style.backgroundColor = color;
    currColorVal.innerText = color;
}

function handleRandomColorBtn(){
    let red = Math.floor(Math.random()*255)+1;
    let green = Math.floor(Math.random()*255)+1;
    let blue = Math.floor(Math.random()*255)+1;

    color = ` rgb(${red},${green},${blue})`;
    changeColor(color);
};
function handleApplyColorBtn(){
    const color = inputBox.value.trim(); 

    if (color === '') {
        alert("Please enter a color name or hex code!");
        return; // Stop the function here
    }
    
    changeColor(color);
    
    inputBox.value = '';
}
// for Enter key press
// function handleInputBox(event){
//     if(event.key === 'Enter'){
//         handleApplyColorBtn();
//     }
// }

randomColor.addEventListener('click', handleRandomColorBtn);
applyColor.addEventListener('click', handleApplyColorBtn);
// inputBox.addEventListener('keyup', handleInputBox)