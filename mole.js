let score=0;
let timeriD;
let gameRunning=false;
const scoreElement=document.getElementById("score");
const playagain=document.getElementById("playagain");

const timerElement=document.getElementById("timer")

const gameover=document.getElementById("gameover");

document.getElementById("start").addEventListener("click", () => {
 StartGame();
});
playagain.addEventListener('click',()=>{
  StartGame();
  gameover.style.display="none";
})

function StartGame() {
  score=0;
  let timer=5;
  gameRunning=true;
  timerElement.textContent = `Timer: ${timer}`;
  clearInterval(timeriD);
  document.querySelectorAll(".bubble").forEach(bubble=>bubble.remove())
  for (let i = 0; i < 10; i++) {
    creatbubble();
  }
   timeriD=setInterval(() => {
    timer--;
  timerElement.textContent=`Timer: ${timer}`;
  
  if(timer===0){
      clearInterval(timeriD);
      gameover.style.display="flex";
      gameover.style.flexDirection="column";
      gameRunning=false;
      const final=document.getElementById("final");
      final.textContent=`Finalscore:${score}`;

    }
  

  
    
  
}, 1000);


}

function creatbubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  const box = document.getElementById("first");
  box.append(bubble);

  let bubblesize = bubble.offsetWidth;
  let boxwidth = box.offsetWidth;
  let boxhight = box.offsetHeight;
  let x = Math.random() * (boxwidth - bubblesize);
  let y = Math.random() * (boxhight - bubblesize);
  bubble.style.top = y + "px";
  bubble.style.left = x + "px";

bubble.addEventListener("click",()=>{
  if(!gameRunning)return;
  score++;
  scoreElement.textContent=`score:${score}`;
  bubble.remove();
  creatbubble();
})

}
