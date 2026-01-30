// let s = function(p) {}
// new p5(s);

let locustArray = []

function setup() {
  createCanvas(windowWidth, windowHeight)
  for (let i = 0; i < 40; i++) {
    locustArray.push(createLocust(random(windowWidth), random(windowHeight), random(['left', 'right'])))
  }
}

function draw() {
  background(255) 
  updateAndDrawLocusts() // Move all locusts
}
function createLocust(x, y, direction) {
  let locust = {
    x: x,
    y: y,
    direction: direction,
    lifespan: random(840, 960) // 14-16 seconds at 60fps
  };
  return locust;
}

// Function to update and draw all locusts
function updateAndDrawLocusts() {
  for (let i = 0; i < locustArray.length - 1; i++) {
    let locust = locustArray[i];
    drawLocust(locust);
    moveLocust(locust);
    locust.lifespan -= 1; // decrease lifespan each frame
    
    // Remove locust if lifespan is 0 or less
    if (locust.lifespan <= 0) {
      locustArray.splice(i, 1);
    }
  }
}

function drawLocust(locust) {
  // Back wing behind body
  noStroke();
  fill(255, 255, 255, 150);
  ellipse(locust.x + 15, locust.y - random(12, 15), 40, 15);
  // Body (long brown rectangle shape)
  fill(139, 115, 85); // darker brown
  ellipse(locust.x, locust.y, 70, 25); // long ellipse for body
  // Locust body stripes
  stroke(101, 84, 63);// brown for stripes
  strokeWeight(2);
  line(locust.x - 15, locust.y + 12, locust.x - 15, locust.y - 10);
  line(locust.x - 5, locust.y + 12, locust.x - 5, locust.y - 10);
  line(locust.x + 5, locust.y + 12, locust.x + 5, locust.y - 10);
  line(locust.x + 15, locust.y + 12, locust.x + 15, locust.y - 10);

  // Head (small dark ellipse at front)
  noStroke();
  fill(80, 65, 45);
  ellipse(locust.x - 32, locust.y, 20, 18);
  
  // Eye (black dot)
  fill(0);
  ellipse(locust.x - 35, locust.y - 5, 5, 7);
  
  // Front wing
  fill(218, 165, 32, 180); // yellow, transparent
  ellipse(locust.x + 20, locust.y - random(5, 10), 45, 18);
  }

// Moving locusts
function moveLocust(locust) {
  locust.x -= random(2, 8);
  
  if (locust.direction === 'left') {
    locust.y -= random(-4, 0); // 4 pixels × 60 frames = 240 pixels down
  } else {
    locust.y -= random(0, 4);
  }
  if (locust.x < 0) {
    locust.x = windowWidth
  }
  if (locust.x > windowWidth) {
    locust.x = 0
  }
  if (locust.y < 0) {
    locust.y = windowHeight
  }
  if (locust.y > windowHeight) {
    locust.y = 0
  }
}



