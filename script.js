//start of game please lock in, you want to do good.
const playBtn = document.getElementById("playBtn"); // starting screen play button
const introScreen = document.getElementById("intro"); //
const toHide = document.querySelectorAll(".tohide"); //
const gameScreen = document.getElementById("gameScreen"); //

const all_shapes = [
  "hexagon",
  "oval",
  "rectangle",
  "kite",
  "square",
  "triangle",
];

const state = {
  pieces: [],
  slots: [],
  placed: 0,
  selectedId: null,
  gameActive: false,
  timeLeft: 0,
  timerInterval: null,
};

// --play button click--
playBtn.addEventListener("click", () => {
  introScreen.style.display = "none";
  toHide.forEach(function (element) {
    element.style.display = "none";
  });
  gameScreen.style.display = "block";
  startGame();
}); //front screen of game

function startGame() {
  //Kills any leftover timer from a previous game.
  clearInterval(state.timerInterval);
  
  state.placed = 0;
  state.selectedId = null;
  state.gameActive = true;
  state.timeLeft = 60;
  state.slots = [];
  state.pieces = [];
   generateShapes(8); // ✅ slots mirror the pieces
}
  let shapesDiv = document.getElementById("shapes");
  let dropBox = document.getElementById("container");

function generateShapes(shapeCount) {

  for (let i = 0; i < shapeCount; i++) {
    let randShape = Math.floor(Math.random() * all_shapes.length); // 0 - 6
    let shape = all_shapes[randShape];
    console.log(shape);

    let randSize = Math.floor(Math.random() * (120 - 50 + 1)) + 120; // 200 - 400

    let randTop = Math.floor(Math.random() * (window.innerHeight - randSize - 320)); // 0 - 800px;
    let randLeft = Math.floor(Math.random() * (window.innerWidth - randSize)); // 0 - 1200px;
    
    //random spin

    let img = document.createElement("img");
    img.src = shape + ".png";
    img.style.width = randSize + "px";
    img.style.height = randSize + "px";
    img.style.position = "absolute"
    img.style.top = randTop + "px";
    img.style.left = randLeft + "px";
    img.setAttribute("draggable", true)
    img.id = shape +"-" + i;
    img.classList.add("shape")
    
    shapesDiv.appendChild(img)
 state.pieces.push(img)


    let slot = document.createElement("img");
    slot.src = shape + ".png";
    slot.style.width = randSize + "px";
    slot.style.height = randSize + "px";
    slot.classList.add("slot")
     slot.id = shape + "-" + i;;

    state.slots.push(slot)
    dropBox.appendChild(slot)
  }


  
const slots = document.getElementsByClassName('slot')
const shapes = document.getElementsByClassName('shape')

for (let i = 0; i < slots.length; i++) {

shapes[i].addEventListener("dragstart", (event) => {
    state.selectedId = event.target.id;
    console.log(state.selectedId)
})

slots[i].addEventListener('dragover', (event)=> {
    //prevent deault to allow drop
    event.preventDefault();
});

slots[i].addEventListener('drop', (event) => {
    event.preventDefault()

    console.log(event)

    if(event.target.id === state.selectedId){
    state.placed++;
    console.log(`Placed: ${state.placed}`);

    //gettimg the dragged element's id from datatransfer 
    // event.target.style.backgroundColor = "green";
    let shape = state.selectedId.split("-")[0];
    event.target.src = shape + "-filled.png"
    shapesDiv.removeChild(document.querySelector(`#shapes #${state.selectedId}`))
    

    console.log("You've placed the correct shape down!")
    }
})
}
}
