// Start game
  // Variables to save the score and player name 
  let score = 0;  
  let playerName = ""; 
  let playGame;

  // To be able to draw on our browser, we need to first have all the necessary methods to assist with out drawing. 

  // The way we do that is, we use the getContext() method on our canvas. This method returns an object which has lots of drawing methods in it. 

  // We use the returned object to do our drawing. Since we are planning to draw a two dimentional game, we pass "2d" as an argument to the getContext() method.

  const canvas = document.querySelector(".canvas");
  const ctx = canvas.getContext("2d");

  // Take a look at the returned object on your console 
  // console.log(ctx);

  // To be able to control the movement of our snake in a controlled way, we are going to create a grid like system on our canvas. The snake then will follow the square grid on our canvas 

  // Lets divide our canvas into 10 by 10 small squares  
  const scale = 20;
  const rows = canvas.height / scale;
  const columns = canvas.width / scale;

  // Now we need an array to save the bodies of our snake 
  let snake = [];

  // Just to give us a start we can initiate the initial head of the snake at (0,0) coordinate 

  // Notice that the first element of our snake contains an object identifying the x and y coordinate of the initial piece of the snake 

  let food = {
    x : (Math.floor(Math.random() *
      columns)) * scale, 
    y : (Math.floor(Math.random() *
      rows)) * scale
  }


  // Get the name of the player 
  let startGameButton = document.getElementById('player-name-form');
  let canvasElement = document.getElementsByClassName('canvas');

  startGameButton.addEventListener("submit", function(event){
    event.preventDefault();
    let playerNameElement = document.querySelector('#player-name-form .first_name');
    playerName = playerNameElement.value; 

    if(playerName !== ""){
      // Hide the title and form wrapper
      document.querySelector('h3').style.display = 'none';
      document.querySelector('.form-wrapper').style.display = 'none';
      
      canvasElement[0].classList.add("visible");
      // Display the player's name and score 
      document.querySelector('.game-info-wrapper').classList.add("visible");
      document.querySelector('.pname-name').innerHTML = playerName;
      document.querySelector('.pscore-score').innerHTML = score;

        snake = [];
        score = 0; 

        snake[0]= {
          x : (Math.floor(Math.random() *
            columns)) * scale,
          y : (Math.floor(Math.random() *
            rows)) * scale
        };
        // console.log(snake);

        

        playGame = setInterval(draw,200);

    }else{
      alert("Please Enter Name First");
      playerNameElement.focus();
    }
    
  });

// call our draw function every 100 ms


//control the snake direction
// Let's initially make the snake move right  
let d = "right";

// Use the keyboard keys to control the direction of the snake 
document.onkeydown = direction;

function direction(event){
  let key = event.keyCode;
  if( key == 37 && d != "right"){
      d = "left";
  }else if(key == 38 && d != "down"){
      d = "up";
  }else if(key == 39 && d != "left"){
      d = "right";
  }else if(key == 40 && d != "up"){
      d = "down";
  }
}
// Function to draw our snake and the food 
function draw() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Draw snake
  for (let i = 0; i < snake.length; i++) {

    // head different color
    if (i === 0) {
      ctx.fillStyle = "#00ffcc";   // head color
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#00ffcc";
    } else {
      ctx.fillStyle = "#22c55e";   // body color
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#22c55e";
    }

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    // rounded snake body
    ctx.beginPath();
    ctx.roundRect(snake[i].x, snake[i].y, scale, scale, 6);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
  }
	// console.log(snake);
	// Draw food 
  // Draw food
  ctx.shadowBlur = 20;
  ctx.shadowColor = "#FFD700";

  const cx = food.x + scale / 2;
  const cy = food.y + scale / 2;

  // fruit gradient
  const gradient = ctx.createRadialGradient(
    cx, cy, 2,
    cx, cy, scale / 2
  );

  gradient.addColorStop(0, "#fff176");
  gradient.addColorStop(1, "#ff9800");

  ctx.fillStyle = gradient;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;

  // fruit shape
  ctx.beginPath();
  ctx.arc(cx, cy, scale / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // shine highlight
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.arc(cx - 4, cy - 4, scale / 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;
  // old head position
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;
  // console.log(snakeX);
  // which direction
  if( d == "left") snakeX -= scale;
  if( d == "up") snakeY -= scale;
  if( d == "right") snakeX += scale;
  if( d == "down") snakeY += scale;

  if (snakeX > canvas.width) {
    snakeX = 0;
  }
  if (snakeY > canvas.height) {
    snakeY = 0;
  }
  if (snakeX < 0) {
    snakeX = canvas.width;
  }
  if (snakeY < 0) {
    snakeY = canvas.height;
  }
  // if the snake eats the food, it grows 
  if(snakeX == food.x && snakeY == food.y){
      food = {
          x : (Math.floor(Math.random() * columns)) * scale,
          y : (Math.floor(Math.random() * rows)) * scale
      }
      // we don't remove the tail

      // Increase score here 
      score += 100;
      document.querySelector('.pscore-score').innerHTML = score;
      // console.log(score);
  }else{
      // remove the tail
      snake.pop();
  }
  // console.log(snake);
  // New head position 
  let newHead = {
      x : snakeX,
      y : snakeY
  }
  // console.log(snake);
  if(eatSelf(newHead,snake)){
    // Add score to the DB in here
    document.querySelector('.hidden-score-wrapper .player_name').value = playerName; 
    document.querySelector('.hidden-score-wrapper .player_score').value = score;
    let scoreform = document.getElementById("game-score");
    scoreform.submit();
  	clearInterval(playGame);
  }
  snake.unshift(newHead);
}

// check if snake is eating itself 
function eatSelf(head,array){
  for(let i = 0; i < array.length; i++){
      if(head.x == array[i].x && head.y == array[i].y){
          return true;
      }
  }
  return false;
}

