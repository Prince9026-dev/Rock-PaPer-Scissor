
    let userscore=0;
    let compscore=0;
    let userupdatescore=document.querySelector(".userscore");
    let compupdatescore=document.querySelector(".compscore");
    let boxes=document.querySelectorAll(".box");
    let ms=document.getElementById("msg");
    // computer genarating random selection 
    let computerrandom=()=>{
        const choice=["Rock","Paper","Scisorr"];
        let randoMno=Math.floor(Math.random()*3);
        let computerrandomselection=choice[randoMno];
        return computerrandomselection;
    }
    let winnerselection=(s,uc,cc)=>{
        if(s){
            userscore++;
            userupdatescore.innerHTML=userscore;
            ms.innerHTML=`You won! ${uc} beats ${cc}`;
            ms.style.backgroundColor="green";
            ms.style.color="white";
        }else{
            compscore++;
            compupdatescore.innerHTML=compscore;
            ms.innerHTML=`You lose  ${cc} beats ${uc}`;
            ms.style.backgroundColor="red";
            ms.style.color="white";
        }
    }
    // draw case
    const drw=()=>{
        ms.innerHTML="Game is drawn play again..";
        ms.style.backgroundColor="aliceblue";
        ms.style.color="black";
    }
let winnerdeciding=(user,comp,drwfun)=>{    
    if(user===comp){
        drwfun;
    }else{
        let Selection=true;
        if(user==="Rock"){
            // Paper, Scisorr
            Selection=comp==="Paper"? false:true;
        }else if(user==="Paper"){
            // Rock, Scisorr
            Selection=comp==="Scisorr"? false:true;
        }else{
            // Paper, Rock
            Selection=comp==="Rock"? false:true;
        }winnerselection(Selection,user,comp);
    }
}



    boxes.forEach((box)=>{
        box.addEventListener("click",function(){
            let computerreturnvalue=computerrandom();
            const uselct=box.getAttribute("id");
            winnerdeciding(uselct,computerreturnvalue,drw());
    })
})