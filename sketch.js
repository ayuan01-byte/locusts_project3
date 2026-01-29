function setup() {
  createCanvas(windowWidth, windowHeight)
  // Create 40 locusts at random positions
  for (let i = 0; i < 40; i++) {
    locustArray.push(createLocust(random(windowWidth), random(windowHeight), random(['left', 'right'])))
  }
}

function draw() {
  background(255) 
  updateAndDrawLocusts() // Move all locusts
}

// Function to update and draw all locusts
function updateAndDrawLocusts() {
  for (let i = 0; i < locustArray.length -1; i++) {
    drawLocust(locustArray[i])
    moveLocust(locustArray[i])
    locustArray[i].lifespan -= 1;
    
    // Remove locust if lifespan is 0 or less
    if (locustArray[i].lifespan <= 0) {
      locustArray.splice(i, 1);
    }
  }
}

// Array to store all locusts
var locustArray = []

// Stores directions and lifespan?
function createLocust(x, y, direction) {
  let locust = {
    x: x,
    y: y,
    direction: direction,
    lifespan: 600 // 10 seconds
  };
  return locust;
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
  line(locust.x, locust.y + 20, locust.x, locust.y - 20);
  line(locust.x + 10, locust.y + 20, locust.x + 10, locust.y - 20);
  line(locust.x + 20, locust.y + 18, locust.x + 20, locust.y - 18);

  // Head (small dark ellipse at front)
  noStroke();
  fill(80, 65, 45);
  ellipse(locust.x - 30, locust.y, 20, 18);
  
  // Eye (black dot)
  fill(0);
  ellipse(locust.x - 35, locust.y - 5, 5, 7);
  
  // Front wing (transparent, in front of body)
  fill(218, 165, 32, 180); // yellow
  ellipse(locust.x + 20, locust.y - random(5, 8), 45, 18);
  }

// Moving locusts
function moveLocust(locust) {
  locust.x -= random(2, 4);
  
  if (locust.direction === 'left') {
    // I don't know where this is moving...?
    locust.y -= random(-4, 0);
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



