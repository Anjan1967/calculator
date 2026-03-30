const display = document.getElementById("display");
const historyList = document.getElementById("history");

let memory = 0;
let isDegree = true;

/* Mode */

document.getElementById("modeBtn").onclick = ()=>{
isDegree = !isDegree;
modeBtn.innerText = isDegree ? "DEG" : "RAD";
};

/* Theme */

document.getElementById("themeBtn").onclick = ()=>{
document.body.classList.toggle("light");
};

/* Input */

function append(val){
display.value += val;
}

function clearDisplay(){
display.value="";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

/* Power */

function square(){
display.value = eval(display.value) ** 2;
}

function cube(){
display.value = eval(display.value) ** 3;
}

/* Memory */

function memoryAdd(){ memory += Number(display.value)||0; }
function memorySubtract(){ memory -= Number(display.value)||0; }
function memoryRecall(){ display.value += memory; }
function memoryClear(){ memory=0; }

/* History */

function addToHistory(text){
const li=document.createElement("li");
li.innerText=text;
historyList.prepend(li);
}

function clearHistory(){
historyList.innerHTML="";
}

/* SMART CALCULATION */

function calculate(){

try{

let exp = display.value.toLowerCase();

/* Convert smart inputs (sin 30 → Math.sin(30)) */

exp = exp
.replace(/sin\s*(\d+)/g,"Math.sin($1)")
.replace(/cos\s*(\d+)/g,"Math.cos($1)")
.replace(/tan\s*(\d+)/g,"Math.tan($1)")
.replace(/asin\s*(\d+)/g,"Math.asin($1)")
.replace(/acos\s*(\d+)/g,"Math.acos($1)")
.replace(/atan\s*(\d+)/g,"Math.atan($1)");

/* 🔥 SMART % LOGIC */

/* a + b% → a + (a*b/100) */
exp = exp.replace(/(\d+)\s*\+\s*(\d+)%/g, (_,a,b)=> 
Number(a) + (Number(a)*Number(b)/100)
);

/* a - b% → a - (a*b/100) */
exp = exp.replace(/(\d+)\s*\-\s*(\d+)%/g, (_,a,b)=> 
Number(a) - (Number(a)*Number(b)/100)
);

/* a * b% → a * (b/100) */
exp = exp.replace(/(\d+)\s*\*\s*(\d+)%/g, (_,a,b)=> 
Number(a) * (Number(b)/100)
);

/* a / b% → a / (b/100) */
exp = exp.replace(/(\d+)\s*\/\s*(\d+)%/g, (_,a,b)=> 
Number(a) / (Number(b)/100)
);

/* DEG mode */

if(isDegree){

exp = exp
.replace(/Math\.sin\(([^)]+)\)/g, (_,v)=>Math.sin(v*Math.PI/180))
.replace(/Math\.cos\(([^)]+)\)/g, (_,v)=>Math.cos(v*Math.PI/180))
.replace(/Math\.tan\(([^)]+)\)/g, (_,v)=>Math.tan(v*Math.PI/180))

.replace(/Math\.asin\(([^)]+)\)/g, (_,v)=>Math.asin(v)*180/Math.PI)
.replace(/Math\.acos\(([^)]+)\)/g, (_,v)=>Math.acos(v)*180/Math.PI)
.replace(/Math\.atan\(([^)]+)\)/g, (_,v)=>Math.atan(v)*180/Math.PI);

}else{

exp = exp
.replace(/Math\.sin\(([^)]+)\)/g, (_,v)=>Math.sin(v))
.replace(/Math\.cos\(([^)]+)\)/g, (_,v)=>Math.cos(v))
.replace(/Math\.tan\(([^)]+)\)/g, (_,v)=>Math.tan(v))

.replace(/Math\.asin\(([^)]+)\)/g, (_,v)=>Math.asin(v))
.replace(/Math\.acos\(([^)]+)\)/g, (_,v)=>Math.acos(v))
.replace(/Math\.atan\(([^)]+)\)/g, (_,v)=>Math.atan(v));

}

/* Final result */

let result = eval(exp);

addToHistory(display.value + " = " + result);

display.value = result;

}catch{
display.value="Error";
}

}

/* Keyboard */

document.addEventListener("keydown",(e)=>{

if("0123456789+-*/.% ".includes(e.key)){
append(e.key);
}

if(e.key==="Enter") calculate();
if(e.key==="Backspace") deleteLast();
if(e.key==="Escape") clearDisplay();

});