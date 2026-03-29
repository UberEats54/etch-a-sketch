let gridSize = 16;
let mousePressionado = false;
let mode = "f";   //b for black, f for degrees of blackness (pencil), rb for rainbow, e for eraser
const container = document.querySelector("#container")

document.addEventListener("mousedown", () => mousePressionado = true);
document.addEventListener("mouseup", () => mousePressionado = false);

// Button handling
const sizeBox = document.querySelector("#sizebox");

const sizeBtn = document.querySelector("#sizebtn");
sizeBtn.addEventListener("click", () =>{
    const newGridSize = sizeBox.value;
    if(gridSize == newGridSize) return;
    if(newGridSize < 1 || newGridSize > 100){
        alert("Invalid value. The size must be 1-100.");
        return;
    }
    gridSize = newGridSize;
    createGrid();
}); 

const checkBox = document.querySelector("#chckbx");
checkBox.addEventListener("click", () =>{
    checkGridHidden();
})

const clearBtn = document.querySelector("#clearbtn");
clearBtn.addEventListener("click", () =>{
    const tiles = document.querySelectorAll(".tiles");
    tiles.forEach((element) =>{
        element.style.backgroundColor = "rgba(0, 0, 0, 0)";
        element.dataset.nivel = 0;
    });
}); 

const allChoiceButtons = document.querySelectorAll(".choicebtn");

const blackBtn = document.querySelector("#blackbtn");
blackBtn.addEventListener("click", () =>{
    allChoiceButtons.forEach((element) => element.style.textDecoration = "none");
    blackBtn.style.textDecoration = "underline";
    mode = "b";
}); 

const rainbowBtn = document.querySelector("#rainbowbtn");
rainbowBtn.addEventListener("click", () =>{
    allChoiceButtons.forEach((element) => element.style.textDecoration = "none");
    rainbowBtn.style.textDecoration = "underline";
    mode = "rb";
}); 

const pencilBtn = document.querySelector("#pencilbtn");
pencilBtn.style.textDecoration = "underline";
pencilBtn.addEventListener("click", () =>{
    allChoiceButtons.forEach((element) => element.style.textDecoration = "none");
    pencilBtn.style.textDecoration = "underline";
    mode = "f";
}); 

const eraserBtn = document.querySelector("#eraserbtn");
eraserBtn.addEventListener("click", () =>{
    allChoiceButtons.forEach((element) => element.style.textDecoration = "none");   
    eraserBtn.style.textDecoration = "underline";
    mode = "e";
}); 

// Creating the tiles
createGrid();

// Functions
function setTileSize(tile){
    let percentage = 100 / gridSize;
    tile.style.width = `${percentage}%`;
    tile.style.height = `${percentage}%`;
}

function setTileBehaviour(tile){    
    switch(mode){
        case "b":
            tile.style.backgroundColor = "rgba(0, 0, 0, 1)";
            tile.dataset.nivel = 1;
            break;
        case "f":
            let nivel = parseFloat(tile.dataset.nivel);
            if(nivel == 1) break;
            nivel += .1;
            tile.style.backgroundColor = `rgba(0, 0, 0, ${nivel})`;
            tile.dataset.nivel = nivel;
            break;
        case "rb":
            let r1 = Math.floor(Math.random()*255);
            let r2 = Math.floor(Math.random()*255);
            let r3 = Math.floor(Math.random()*255);
            tile.style.backgroundColor = `rgba(${r1}, ${r2}, ${r3}, 1)`;
            tile.dataset.nivel = 1;
            break;
        case "e":
            tile.style.backgroundColor = "rgba(0, 0, 0, 0)";
            tile.dataset.nivel = 0;
            break;  
        default:
            console.log("Invalid mode.");
            break;
    }
}

function createGrid(){
    const tiles = document.querySelectorAll(".tiles");
    tiles.forEach((element) => element.remove());

    for(let i = 0; i < Math.pow(gridSize, 2); i++){
        const tile = document.createElement("div");
        tile.dataset.nivel = 0;
        tile.className = "tiles";
        tile.style.backgroundColor = "rgba(0, 0, 0, 0)";
        setTileSize(tile);
        tile.addEventListener("mousedown", () => setTileBehaviour(tile));
        tile.addEventListener("mouseenter", () =>{
            if(mousePressionado)setTileBehaviour(tile)
        });
        container.appendChild(tile);
    }
    checkGridHidden();
}

function checkGridHidden(){
    const tiles = document.querySelectorAll(".tiles");
    if(!checkBox.checked){
        tiles.forEach((element) =>{
            element.style.border = "1px solid black";
            element.style.boxSizing = "border-box";
        })
    }
    else{
        tiles.forEach((element) =>{
            element.style.border = "0px solid black";
        })
    }
}