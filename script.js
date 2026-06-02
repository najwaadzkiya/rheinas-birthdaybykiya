/* ========================= */
/* ELEMENTS */
/* ========================= */

const passcodeInputs =
document.querySelectorAll(".pin");

const bgMusic =
document.getElementById("bgMusic");

const passcodeMessage =
document.getElementById("passcodeMessage");

/* ========================= */
/* PIN AUTO MOVE */
/* ========================= */

passcodeInputs.forEach((input,index)=>{

input.addEventListener("input",()=>{

if(
input.value.length === 1 &&
index < passcodeInputs.length - 1
){

passcodeInputs[index + 1].focus();

}

});

input.addEventListener("keydown",(e)=>{

if(
e.key === "Backspace" &&
input.value === "" &&
index > 0
){

passcodeInputs[index - 1].focus();

}

});

});

/* ========================= */
/* GET PASSCODE */
/* ========================= */

function getPasscode(){

let code = "";

passcodeInputs.forEach(input=>{

code += input.value;

});

return code;

}

/* ========================= */
/* CHECK PASSCODE */
/* ========================= */

function checkPasscode(){

const passcode =
getPasscode();

if(passcode === "020626"){

passcodeMessage.innerHTML =
"Access Granted 💙";

passcodeMessage.style.color =
"#AFCBFF";

startMusic();

setTimeout(()=>{

showDatePage();

},1200);

}else{

passcodeMessage.innerHTML =
"Wrong Passcode";

passcodeMessage.style.color =
"#ff9b9b";

shakePasscode();

}

}

/* ========================= */
/* SHAKE EFFECT */
/* ========================= */

function shakePasscode(){

const container =
document.querySelector(".pin-container");

container.animate(

[
{
transform:"translateX(0px)"
},
{
transform:"translateX(-8px)"
},
{
transform:"translateX(8px)"
},
{
transform:"translateX(-8px)"
},
{
transform:"translateX(0px)"
}
],

{
duration:350
}

);

}

/* ========================= */
/* MUSIC */
/* ========================= */

function startMusic(){

if(bgMusic){

bgMusic.volume = 0.4;

bgMusic.play().catch(()=>{

console.log(
"Autoplay blocked."
);

});

}

}

/* ========================= */
/* PAGE SWITCH */
/* ========================= */

function hideAllPages(){

const pages = [

"passcodePage",
"datePage",
"loadingPage",
"envelopePage",
"heroPage",
"letterPage"

];

pages.forEach(id=>{

const page =
document.getElementById(id);

if(page){

page.classList.add("hidden");

}

});

}

/* ========================= */
/* DATE PAGE */
/* ========================= */

function showDatePage(){

hideAllPages();

document
.getElementById("datePage")
.classList.remove("hidden");

setTimeout(()=>{

showLoadingPage();

},3000);

}

/* ========================= */
/* LOADING PAGE */
/* ========================= */

function showLoadingPage(){

hideAllPages();

document
.getElementById("loadingPage")
.classList.remove("hidden");

setTimeout(()=>{

showEnvelopePage();

},3500);

}

/* ========================= */
/* ENVELOPE PAGE */
/* ========================= */

function showEnvelopePage(){

hideAllPages();

document
.getElementById("envelopePage")
.classList.remove("hidden");

}

/* ========================= */
/* OPEN ENVELOPE */
/* ========================= */

function openEnvelope(){

const flap =
document.querySelector(
".envelope-flap"
);

const paper =
document.querySelector(
".letter-paper"
);

if(flap){

flap.style.transform =
"rotateX(180deg)";

}

if(paper){

paper.style.transform =
"translateY(-60px)";

}

setTimeout(()=>{

showHeroPage();

},1800);

}

/* ========================= */
/* HERO PAGE */
/* ========================= */

function showHeroPage(){

hideAllPages();

document
.getElementById("heroPage")
.classList.remove("hidden");

window.scrollTo({

top:0,
behavior:"smooth"

});

}

/* ========================= */
/* LETTER PAGE */
/* ========================= */

function showLetter(){

hideAllPages();

document
.getElementById("letterPage")
.classList.remove("hidden");

window.scrollTo({

top:0,
behavior:"smooth"

});

fadeLetter();

}

/* ========================= */
/* LETTER ANIMATION */
/* ========================= */

function fadeLetter(){

const letter =
document.querySelector(
".letter-paper-big"
);

if(letter){

letter.animate(

[
{
opacity:0,
transform:
"translateY(40px)"
},
{
opacity:1,
transform:
"translateY(0px)"
}
],

{
duration:1000,
fill:"forwards"
}

);

}

}

/* ========================= */
/* REPLAY */
/* ========================= */

function restartWebsite(){

hideAllPages();

document
.getElementById("passcodePage")
.classList.remove("hidden");

passcodeInputs.forEach(input=>{

input.value = "";

});

passcodeInputs[0].focus();

window.scrollTo({

top:0,
behavior:"smooth"

});

}

/* ========================= */
/* PARALLAX HERO */
/* ========================= */

window.addEventListener(

"mousemove",

(e)=>{

const heroPhoto =
document.querySelector(
".hero-photo"
);

if(!heroPhoto) return;

const x =
(e.clientX /
window.innerWidth - .5) * 8;

const y =
(e.clientY /
window.innerHeight - .5) * 8;

heroPhoto.style.transform =

`scale(1.05)
translate(${x}px, ${y}px)`;

}

);

/* ========================= */
/* START */
/* ========================= */

window.onload = ()=>{

if(passcodeInputs.length){

passcodeInputs[0].focus();

}

};