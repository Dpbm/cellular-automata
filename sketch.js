const WIDTH = 1600;
const HEIGHT = 800;
const STEP = 10;
const TOTAL_SQUARES_W = WIDTH / STEP;
const TOTAL_SQUARES_H = HEIGHT / STEP;

let SEED = Array(TOTAL_SQUARES_W).fill(0);
SEED[parseInt(Math.ceil(TOTAL_SQUARES_W/2))] = 1;
SEED[1] = 1;
SEED[9] = 1;
SEED[20] = 1;
SEED[30] = 1;

const get_color = (v) => 255 * (1-v);

function funcs(row, pos){
  const mapping = [
    1, 0, 0, 1, 0, 1, 1, 0
  ]
  const idx = parseInt(`${row[pos-1]}${row[pos]}${row[pos+1]}`,2);
  return mapping[idx];
}

function setup() {
  createCanvas(WIDTH, HEIGHT);
  for (let j = 0; j < TOTAL_SQUARES_W; j ++){
    fill(get_color(SEED[j]));
    rect(j*STEP,0,STEP,STEP);
  }
  
  let prev_row = SEED;
  for(let i = 1; i < TOTAL_SQUARES_H; i++){
    let new_row = [];
    for (let j = 0; j < TOTAL_SQUARES_W; j ++){
      if( j >= 1 && j <= TOTAL_SQUARES_W-2){
        let v = funcs(prev_row, j);
        new_row.push(v);
        fill(get_color(v));
        
      }else{
        new_row.push(0);
        fill(255);
      }
      
      rect(j*STEP,i*STEP,STEP,STEP);
    }
    prev_row = new_row;
  }
}

function draw() {}