
var timer = 20;
var score = 0;
var hitrn = 0;



function makeBubble(){
    
    var clutter = "";

for(var i = 1; i<=115; i++){
    var rn = Math.floor(Math.random()*10)
     clutter += `<div class="bubble">${rn}</div>`;

}

document.querySelector("#pbtm").innerHTML = clutter;

}


function runTimer(){
   var timerx =  setInterval(function(){
        if(timer>0){
            timer--;
            
        document.querySelector("#timerval").textContent = timer;
        }else{
            clearInterval(timerx);
            
            document.querySelector("#pbtm").innerHTML = `<h1>TIME IS OVER</h1>`;
        }
        
    },1000);
        
    
}

function getNewHit(){
     hitrn = Math.floor(Math.random()*10)

    document.querySelector("#hitval").textContent = hitrn;
}

function increaseScore(){
     score += 10;
    document.querySelector("#scoreval").textContent = score;
}


document.querySelector("#pbtm").addEventListener("click",function(dets){
    var snum = Number(dets.target.textContent);
    if(snum == hitrn){
        increaseScore();
        getNewHit();
        makeBubble();
        
    }
})


getNewHit();
runTimer();

makeBubble();


