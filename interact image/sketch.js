//use mouse to drag the ball
let rotX = 0;
let rotY = 0;

const R = 220;
const tubeRadius = 12;

function setup() {
  createCanvas(700, 600, WEBGL);
  noStroke();
}

function draw() {
  background(0);


  rotateX(rotX);
  rotateY(rotY);

  const latStep = PI / 10;     
  const lonStep = PI / 10;     
  for (let lat = -HALF_PI; lat <= HALF_PI; lat += latStep) {
    for (let lon = 0; lon < TWO_PI; lon += lonStep) {
      push();


      let x = R * cos(lat) * cos(lon);
      let y = R * cos(lat) * sin(lon);
      let z = R * sin(lat);
      translate(x, y, z);


      rotateY(lon);
      rotateX(lat);


      ambientMaterial(
        random(100, 255),
        random(100, 255),
        random(100, 255),
        200
      );
      normalMaterial();

      torus(tubeRadius, tubeRadius/3, 16, 12);

      pop();
    }
  }
}


function mouseDragged() {
  rotY += (mouseX - pmouseX) * 0.01;
  rotX -= (mouseY - pmouseY) * 0.01;
}