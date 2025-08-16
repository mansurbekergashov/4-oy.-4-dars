let mainRect = document.querySelector(".max-rectangle");


mainRect.style.cssText = `
    display: flex;
    height: 500px;
    max-height: 100%;
`;




let elRect1 = document.querySelector(".rect-1");

elRect1.style.cssText = `
    background-color: rgba(226, 134, 37, 1);
    border-radius: 8px 0  0 8px;
`;





let elRect2 = document.querySelector(".rect-2");

elRect2.style.cssText = `
    background-color: rgba(0, 105, 113, 1)
`;



let elRect3 = document.querySelector(".rect-3");

elRect3.style.cssText = `
    background-color: rgba(0, 65, 64, 1);
    border-radius: 0 8px  8px 0;

`;



let elCircleAndCar = document.querySelectorAll(".circle-and-car");

elCircleAndCar.forEach(el => {
    el.style.cssText = `
    padding-left: 48px;
    padding-top: 48px;
    padding-right: 195px;
    padding-bottom: 35px;
    display: flex;
  
    
`});




let elCircle = document.querySelectorAll(".circle");

elCircle.forEach(el => {
    el.style.cssText = `
    width: 40px;
    height: 40px;
    background-color: black;
    border-radius: 50%;
    opacity: 20%;

`
});



let elCarImg = document.querySelectorAll(".car");

elCarImg.forEach(el => {
    el.style.cssText = `
    margin-left: -20px;
    width: 44px;
    height: 20px;
    margin-top: 11px;
`
});




let elFirstH1 = document.querySelectorAll("h1");

elFirstH1.forEach(el => {
    el.style.cssText = `
    color: white;
    padding-left: 48px;
    padding-right: 160px;
    padding-bottom: 25px;
    font-family: "Big Shoulders";
    font-weight: 600;
    font-size: 40px;

`
});



let elP = document.querySelectorAll("p");

elP.forEach(el => {
    el.style.cssText = `
    padding-left: 48px;
    padding-right: 48px;
    padding-bottom: 83px;
    color: white;
    font-family: "Lexend Deca";
    font-weight: 400;
    line-height: 25px;
    font-size: 15px;
    letter-spacing: 0;

`
});





let elButton = document.querySelectorAll("button");

elButton.forEach(el => {
    el.style.cssText = `
    margin-left: 48px;
    margin-right: 113px;
    padding-bottom: 48px;
    background-color: white;
    width: 146px;
    height: 48px;
    border: 0px solid;
    border-radius: 25px;
    display: flex;
    justify-content: center;
`
});







let elA1 = document.querySelector(".first-a");

elA1.style.cssText = `
    text-decoration: none;
    margin-top: 13px;
    margin-bottom: 12px;
    color: rgba(226, 134, 37, 1);
    font-size: 15px;
    font-family: "Lexend Deca";
`;

let elA2 = document.querySelector(".second-a");

elA2.style.cssText = `
    text-decoration: none;
    margin-top: 13px;
    margin-bottom: 12px;
    color: rgba(0, 105, 113, 1);
    font-size: 15px;
    font-family: "Lexend Deca";


`;

let elA3 = document.querySelector(".third-a");

elA3.style.cssText = `
    text-decoration: none;
    margin-top: 13px;
    margin-bottom: 12px;
    color: rgba(0, 65, 64, 1);
    font-size: 15px;
    font-family: "Lexend Deca";


`;











