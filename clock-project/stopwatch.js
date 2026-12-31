//  inner text ma hum html ma text diya hotah hai magar js kah throught huhe update karana hai ius kah liya inner text used kartay hai  2(2) emty hu ius ma updte karna hu tuh ius kah liya y text conent used kartay hai (3)  oragar hum text ma tags used karna hutuius kah liya hm inner.html used kaetay hai
// let day=prompt('Wha is day today?') .toLowerCase() 

let hours=0;
let minutes=0;
let seconds=0;
let interval;

function update(){
seconds++;
if(seconds===60){
   seconds=0;
   minutes++; 
}
if(minutes===60){
    minutes=0;
    hours++;
}


document.getElementById("stopWatch").innerText=
    (hours<10 ?"0" : "" )+hours+":"+(minutes<10 ?"0" :"") +minutes+":" +(seconds<10?"0" :"")+seconds;
}

function start(){
interval=setInterval(update,1000);

}
function stopy(){
clearInterval(interval);

}
function reset() {
    clearInterval(interval);
    hours=0;
    minutes=0;
    seconds=0;
document.getElementById("stopWatch").innerText="00:00:00"

}
