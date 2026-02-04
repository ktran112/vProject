const envelope = document.querySelector(".envelope");

const container = document.querySelector(".container");

const music = document.querySelector(".music");

const touch = document.querySelector(".touch");

const stink = document.querySelector(".stink");

const yip = document.querySelector(".yip");

const clever = document.querySelector(".clever");

const confetti = document.querySelector(".confetti");


const letter = document.createElement("div");

const letterHead = document.createElement("p");
letterHead.textContent = "Dear Umanga,";

const letterBody = document.createElement("p");
letterBody.textContent = "Would you like to";

const beMyVal = document.createElement("p");
beMyVal.textContent = "be my Valentine?"

const buttonContainer = document.createElement("div");

const yesButton = document.createElement("button");
yesButton.textContent = "YES!";

const noButton = document.createElement("button");
noButton.textContent = "no";

const sadness = document.createElement("div");

const yippie = document.createElement("div");

const thankYou = document.createElement("p");
thankYou.textContent = "YYAYAYAAYAY";

const youAre = document.createElement("p");
youAre.textContent = "YOU ARE MY VALENTINE";

const dancingCat1 = document.createElement("img");
dancingCat1.src = "./src/img/dancingCat.gif";

const dancingCat2 = document.createElement("img");
dancingCat2.src = "./src/img/dancingCat.gif";



envelope.addEventListener("click", removeEnvelope);




function removeEnvelope()
{
    envelope.removeEventListener("click", removeEnvelope)
    envelope.classList.add("zoom-out-effect");
    
    setTimeout(() => {
        envelope.remove();
    }, 1000);    
    
    letterSlide();
    
}    


function letterSlide() {
    setTimeout( () =>
        {
            const letter = document.createElement("div");
            letter.classList.add("letter"); // Animation starts now
            document.body.appendChild(letter);
            letter.appendChild(letterHead);
            letter.appendChild(letterBody);
            letter.appendChild(beMyVal);
            letter.appendChild(buttonContainer);
            buttonContainer.appendChild(yesButton);
            buttonContainer.appendChild(noButton);
            letterHead.classList.add("letterHead");
            letterBody.classList.add("letterBody");
            beMyVal.classList.add("beMyVal");
            buttonContainer.classList.add("buttonContainer");
            yesButton.classList.add("yesButton");
            noButton.classList.add("noButton");
            
            let yesClicked;
            let noClicked;
            yesClicked = document.querySelector(".yesButton");
            noClicked = document.querySelector(".noButton");
            
            noClicked.addEventListener("click", () =>
            {
            music.pause();
            stink.play();
            document.body.appendChild(sadness);
            sadness.classList.add("sadness");
            });

            yesClicked.addEventListener("click", () =>
            {  
                letter.remove();
                confetti.play();
                yip.play();
                clever.play();
                container.appendChild(yippie);
                yippie.appendChild(thankYou);
                yippie.appendChild(youAre);
                yippie.appendChild(dancingCat1);
                yippie.appendChild(dancingCat2);
                yippie.classList.add("yippie");
                dancingCat1.classList.add("dancingCat");
                dancingCat1.classList.add("cat1");
                dancingCat2.classList.add("dancingCat");
                dancingCat2.classList.add("cat2");
                thankYou.classList.add("thankYou");
                youAre.classList.add("youAre");
                

            }
);


        },  1000)
    }
    

