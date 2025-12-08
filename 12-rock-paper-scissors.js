let score=JSON.parse(localStorage.getItem('score'))||{
        win:0,
        lose:0,
        Tie:0,
    };
    updateScoreElements();


    console.log(JSON.parse(localStorage.getItem('score')));

    function updateScoreElements(){
      document.querySelector('.js-score').innerHTML=
    `WIN: ${score.win} , TIE: ${score.Tie} , LOSE: ${score.lose}`;
    }

    function resetScoreCheck(){
      let htmlcontent='';
        const htmlvalue=document.querySelector('.reset-check');
        htmlvalue.innerHTML=`Are you sure you want to reset the score? <button class="yes-class">Yes</button>  <button class="no-class">No</button>`;
        htmlcontent+=htmlvalue;
        document.querySelector('.yes-class').addEventListener('click',()=>{
          restartGame();
          window.alert('Game Restarted');
          document.querySelector('.reset-check').innerHTML='';
        });
        document.querySelector('.no-class').addEventListener('click',()=>{
          document.querySelector('.reset-check').innerHTML='';
        });
      }

    function restartGame(){
      score.win=0;
      score.Tie=0;
      score.lose=0;
      console.log(`WIN:${score.win} TIE:${score.Tie} LOSE:${score.lose}`);
      localStorage.removeItem('score');
      updateScoreElements();
      document.querySelector('.js-result').innerHTML='';
      document.querySelector('.js-moves').innerHTML='';
    }


    let isAutoPlaying=false;

    let intervalId;

    function autoPlay(){
      if(!isAutoPlaying){
    intervalId=setInterval(()=>{
      const playerMove=pickComputerMove();
        playGame(playerMove);
      },2000);
      isAutoPlaying=true;
      const element=document.querySelector('.auto-play-button');
      if(element.innerHTML==='Auto Play'){
        element.innerHTML=`Stop Play`;
        element.classList.add('stop-play-class');
      }
      }
      else{
        clearInterval(intervalId);
        isAutoPlaying=false;
        const element=document.querySelector('.auto-play-button');
      if(element.innerHTML==='Stop Play'){
        element.innerHTML=`Auto Play`;
        element.classList.remove('stop-play-class');
      }
        
      }
    }

    document.querySelector('.reset-score-button').addEventListener('click',resetScoreCheck);

    document.body.addEventListener('keydown',(event)=>{
      if((event.key==='r')||(event.key==='R')){
        playGame('rock');
      }
       else if((event.key==='p')||(event.key==='P')){
        playGame('paper');
      }
      else if((event.key==='s')||(event.key==='S')){
        playGame('scissors');
      }
      else if((event.key==='a')||(event.key==='A')){
        autoPlay();
      }
      else if(event.key==='Backspace'){
        resetScoreCheck();
        }
      else{
        alert('Invalid Key Entered !');
      }
      
    });

    document.querySelector('.rock-button').addEventListener('click',()=>{
    playGame('rock');
    });

    document.querySelector('.paper-button').addEventListener('click',()=>{
    playGame('paper');
    });
    document.querySelector('.scissors-button').addEventListener('click',()=>{
    playGame('scissors');
    });
    
    function playGame(playerMove){
      const computerMove = pickComputerMove();
      let result = "";

      if(playerMove === computerMove){
        result = "TIE.";
        score.Tie++;
      }
      else if(
        (playerMove === "rock" && computerMove === "paper") ||
        (playerMove === "paper" && computerMove === "scissors") ||
        (playerMove === "scissors" && computerMove === "rock")
      ){
        result = "You Lose!";
        score.lose++;
      }
      else{
        result = "You Win!";
       score.win++;
      }

    localStorage.setItem('score',JSON.stringify(score));
    updateScoreElements();

    document.querySelector('.js-result').innerHTML=result;
    document.querySelector('.js-moves').innerHTML=`You 
    <img class="move-icon" src="images/${playerMove}-emoji.png">
    <img class="move-icon" src="images/${computerMove}-emoji.png"> Computer`;

      console.log(`You picked: ${playerMove}
Computer picked: ${computerMove}
Result: ${result}
WIN: ${score.win}  TIE: ${score.Tie}  LOSE: ${score.lose}`);
    }

    function pickComputerMove(){
      const randomNumber = Math.random();
      if(randomNumber < 1/3) return "rock";
      else if(randomNumber < 2/3) return "paper";
      else return "scissors";
    }

  