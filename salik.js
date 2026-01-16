let display = document.querySelector(".screen");
let sound = document.getElementById("clickSound");
let historyList = document.getElementById("historyList");

// Play sound mobile + desktop
function playSound(){
    if(!sound) return;
    try{
        sound.pause();
        sound.currentTime = 0;
        sound.play();
    }catch(e){}
}

// Helper to convert degrees to radians for sin/cos/tan
function degToRad(deg){
    return deg * (Math.PI/180);
}

// Button press for standard / operators
function press(val, btn){
    playSound();

    if(val === "AC"){
        display.value = "";
    } else if(val === "DE"){
        display.value = display.value.slice(0,-1);
    } else if(val === "="){
        try{
            let expression = display.value;

            // Auto-close unmatched parentheses
            let openParens = (expression.match(/\(/g) || []).length;
            let closeParens = (expression.match(/\)/g) || []).length;
            expression += ")".repeat(openParens - closeParens);

            // Replace sin/cos/tan with Math.sin/Math.cos/Math.tan in radians
            expression = expression.replace(/sin\(([^)]+)\)/g, (_, val) => `Math.sin(degToRad(${val}))`);
            expression = expression.replace(/cos\(([^)]+)\)/g, (_, val) => `Math.cos(degToRad(${val}))`);
            expression = expression.replace(/tan\(([^)]+)\)/g, (_, val) => `Math.tan(degToRad(${val}))`);

            let result = eval(expression);
            addHistory(display.value + " = " + result);
            display.value = result;
        } catch{
            display.value = "Error";
        }
    } else{
        display.value += val;
    }

    btn.classList.add("clicked");
    setTimeout(()=>btn.classList.remove("clicked"),150);
}

// Scientific function buttons
function pressFunc(func, btn){
    playSound();
    // If sin/cos/tan, just append func + "("
    display.value += func;
    btn.classList.add("clicked");
    setTimeout(()=>btn.classList.remove("clicked"),150);
}

// Add to history
function addHistory(text){
    let li = document.createElement("li");
    li.textContent = text;
    historyList.prepend(li);
}

// Theme toggle
function toggleTheme(){
    document.body.classList.toggle("light");
}

// Keyboard support
document.addEventListener("keydown", e=>{
    const key = e.key;
    if((key >= '0' && key <= '9') || "+-*/().".includes(key)){
        display.value += key;
    } else if(key === "Enter"){
        try{
            let expression = display.value;

            // Auto-close unmatched parentheses
            let openParens = (expression.match(/\(/g) || []).length;
            let closeParens = (expression.match(/\)/g) || []).length;
            expression += ")".repeat(openParens - closeParens);

            // Replace sin/cos/tan with Math.sin/Math.cos/Math.tan in radians
            expression = expression.replace(/sin\(([^)]+)\)/g, (_, val) => `Math.sin(degToRad(${val}))`);
            expression = expression.replace(/cos\(([^)]+)\)/g, (_, val) => `Math.cos(degToRad(${val}))`);
            expression = expression.replace(/tan\(([^)]+)\)/g, (_, val) => `Math.tan(degToRad(${val}))`);

            let result = eval(expression);
            addHistory(display.value + " = " + result);
            display.value = result;
        }catch{
            display.value="Error";
        }
    } else if(key === "Backspace"){
        display.value = display.value.slice(0,-1);
    } else if(key.toLowerCase() === 'c'){ // Clear
        display.value="";
    }
});

// Steps toggle
const steps = document.querySelectorAll('.step');

steps.forEach(step => {
  step.addEventListener('click', () => {
    steps.forEach(s => {
      if(s !== step){
        s.classList.remove('open');
      }
    });
    step.classList.toggle('open');
  });
});