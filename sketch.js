const WIDTH = 800;
const HEIGHT = 800;
const MAX_PER_ROW_CHECKBOX = 10;

let SQUARE_SIDE = 10;
let TOTAL_SQUARES_W = WIDTH / SQUARE_SIDE;
let TOTAL_SQUARES_H = HEIGHT / SQUARE_SIDE;

let seed = Array(TOTAL_SQUARES_W).fill(0);

let squareSideInput;
let mappingCheckboxes = [];
let seedCheckboxes = [];
let sendButton;


let tick = 0;
let max_ticks = TOTAL_SQUARES_H;
let prevRow = [...seed];

let mapping = Array(8).fill(0);

const get_color = (v) => 255 * (1-v);
const get_row_col_checkbox_seed = () => ([
  HEIGHT + 170 + (Math.floor(seedCheckboxes.length/MAX_PER_ROW_CHECKBOX) * 15), 
  (seedCheckboxes.length%MAX_PER_ROW_CHECKBOX) * 15
]);

function funcs(row, pos){
  const idx = parseInt(`${pos-1 < 0 ? 0 : row[pos-1]}${row[pos]}${row+1 > TOTAL_SQUARES_W ? 0 : row[pos+1]}`,2);
  return mapping[idx];
}

function setupSeedInput(){
  updateTotalSquares();
  
  let total_update = seedCheckboxes.length - TOTAL_SQUARES_W;
  
  if(seedCheckboxes.length <= 0){
    for(let i = 0; i < TOTAL_SQUARES_W; i++){
      let checkbox = createCheckbox()
      let [row,col] = get_row_col_checkbox_seed()
      checkbox.position(col, row);
      seedCheckboxes.push(checkbox)
    }
  }else if (total_update > 0){
    for(let i = 0; i < total_update; i++){
      element = seedCheckboxes.pop()
      element.remove();
      seed.pop();
    }
  }else if(total_update < 0){
    for(let i = 0; i < (-1)*total_update; i++){
      let checkbox = createCheckbox()
      let [row,col] = get_row_col_checkbox_seed()
      checkbox.position(col, row);
      seedCheckboxes.push(checkbox)
      seed.push(0);
    }
  }
  
  let [row,_] = get_row_col_checkbox_seed()
  sendButton.position(0, row+30);
}

function updateTotalSquares(){
  SQUARE_SIDE = parseInt(squareSideInput.value());
  TOTAL_SQUARES_W = Math.floor(WIDTH/SQUARE_SIDE);
  TOTAL_SQUARES_H = Math.floor(HEIGHT/SQUARE_SIDE);
}

function setup() {
  createCanvas(WIDTH, HEIGHT);
  
  let p;
  p = createP("Square Side: ")
  p.position(0, HEIGHT+10);
  
  squareSideInput = createInput(SQUARE_SIDE, 'number');
  squareSideInput.position(0, HEIGHT+50);
  squareSideInput.input(setupSeedInput)

  p = createP("Function Mapping: ")
  p.position(0, HEIGHT+70);
  
  for(let i = 0; i < 8; i++){
    let checkbox = createCheckbox()
    checkbox.position(i*15, HEIGHT+110);
    mappingCheckboxes.push(checkbox)
  }
  p = createP("Seed: ")
  p.position(0, HEIGHT+130);
  
  sendButton = createButton('Generate');
  sendButton.mousePressed(restartGenerating);

  setupSeedInput();
}

function restartGenerating(){
  mapping = mappingCheckboxes.map( (checkbox) => Number(checkbox.checked()) );
  seed = seedCheckboxes.map( (checkbox) => Number(checkbox.checked()) );
  prevRow = [...seed];
  tick = 0;
  max_ticks = TOTAL_SQUARES_H;
}

function drawSeed(){
  for (let j = 0; j < TOTAL_SQUARES_W; j ++){
        fill(get_color(seed[j]));
        rect(j*SQUARE_SIDE,0,SQUARE_SIDE,SQUARE_SIDE);
  }
}

function drawNextRow(prevRow, rowI){
  let newRow = [];
  for (let j = 0; j < TOTAL_SQUARES_W; j ++){
      let v = funcs(prevRow, j);
      newRow.push(v);
      fill(get_color(v));
      rect(j*SQUARE_SIDE,rowI*SQUARE_SIDE,SQUARE_SIDE,SQUARE_SIDE);
    }
  return newRow
}

function draw(){
  
  if (tick < max_ticks){
    
    if (tick == 0){
      clear();
      drawSeed();
    }else{
      prevRow = drawNextRow(prevRow, tick);
    }

    
    tick ++;
  }
  
}
