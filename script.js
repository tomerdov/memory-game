const MAX_CARDS = 12;
const memoryCardSelector = ".memoryCard";
const flipClass = "flip";
const hpBtn = document.getElementById("hpBtn");
const dogBtn = document.getElementById("dogsBtn");
const catBtn = document.getElementById("catsBtn");
const rndBtn = document.getElementById("randomBtn");
const backImgs = document.querySelectorAll(".backFace");
const frontImgs = document.querySelectorAll(".frontFace");


let lockBoard = false;
let hasFlippedCard = false;

let firstCard = null;
let secondCard = null;

let hpData =[];
let dogData= [];
let catData = [];

async function GetData() {
   hpData = [];
  dogData = [];
  catData = [];

  const res1 = await fetch("https://hp-api.onrender.com/api/characters");
  const data1 = await res1.json();
  
  
  for (let i = 0; i < 7; i++){
    hpData.push(data1[i].image);
  }

  const res2 = await fetch("https://dog.ceo/api/breeds/image/random/7");
  const data2 = await res2.json();

  dogData = data2.message;
  

  const res3 = await fetch("https://api.thecatapi.com/v1/images/search?limit=7");
  let data3 = await res3.json();
  data3 = data3.slice(0, 7);
  
  for (let i = 0; i < 7; i++){
    catData.push(data3[i].url);
  }  
}

(async () => {
  await GetData();
})();


hpBtn.addEventListener("click",function(){
   backImgs.forEach((img) => {
    img.src = hpData[0];
  });
  const images = hpData.slice(1, 7);

  frontImgs.forEach((img,i)=>{
    const imgIndex = Math.floor(i / 2);
    img.src =images[imgIndex];
  });

});

dogBtn.addEventListener("click",function(){
   backImgs.forEach((img) => {
    img.src = dogData[0];
  });
  const images = dogData.slice(1, 7);

   frontImgs.forEach((card, i) => {
    const imgIndex = Math.floor(i / 2);
    card.src = images[imgIndex];
  });
});

catBtn.addEventListener("click",function(){
   backImgs.forEach((img) => {
    img.src = catData[0];
  });
  const images = catData.slice(1,7);

  frontImgs.forEach((img,i)=>{
    const imgIndex = Math.floor(i / 2);
    img.src = images[imgIndex];
  });
});

rndBtn.addEventListener("click",function(){

  let randomImg = Math.floor(Math.random() *3)+ 1;
  if(randomImg === 1){
   backImgs.forEach((img) => {
    img.src = hpData[0];
   });
  }
  else if (randomImg === 2){
   backImgs.forEach((img) => {
    img.src = catData[0];
   });
  }
  else 
   backImgs.forEach((img) => {
    img.src = dogData[0];
   });
})


document.addEventListener("DOMContentLoaded", () => {
  const cardElList = document.querySelectorAll(memoryCardSelector);

  const shuffleCards = () => {
    cardElList.forEach((card) => {
      const randomOrder = Math.floor(Math.random() * MAX_CARDS);
      card.style.order = randomOrder;
    });
  };

  shuffleCards();

  const handleClickFlip = (e) => {
    const clickedCard = e.target.closest(memoryCardSelector);
    console.log(clickedCard);

    if (firstCard === clickedCard || lockBoard) {
      return;
    }

    clickedCard.classList.add(flipClass);

    if (!hasFlippedCard) {
      hasFlippedCard = true;
      firstCard = clickedCard;
      return;
    }

    secondCard = clickedCard;
    lockBoard = true;

    checkForMatch();
  };

  cardElList.forEach((card) => {
    card.addEventListener("click", handleClickFlip);
  });

  const checkForMatch = () => {
    const isMatch = firstCard.dataset.card === secondCard.dataset.card;

    isMatch ? disableMatchedCards() : flipCardsBack();
  };

  const disableMatchedCards = () => {
    firstCard.removeEventListener("click", handleClickFlip);
    secondCard.removeEventListener("click", handleClickFlip);
    resetTurn();
  };
  const flipCardsBack = () => {
    setTimeout(() => {
      firstCard.classList.remove(flipClass);
      secondCard.classList.remove(flipClass);
      resetTurn();
    }, 1500);
  };

  const resetTurn = () => {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
  };
});