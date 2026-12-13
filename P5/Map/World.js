// --------------------------------------------
//  Global variables
// --------------------------------------------

let kort;     
let valgt = 0;   // which pillow is clicked on
let peoplecount1 = 0; // number of people around pillows
let peoplecount2 = 0;
let peoplecount3 = 0;


// --------------------------------------------
// MillisUpdate
// --------------------------------------------
const WEATHER_REFRESH_INTERVAL = 1800000; // every 30 minutes 
let lastWeatherUpdate = 0;

// --------------------------------------------
//  Point 1
// --------------------------------------------

//variables for point 1:
let punkt1_navn      = "Grønningen";
let punkt1_tekst     = "Park og grønne områder på Amager";
let punkt1_lat       = 55.66027925893464;   
let punkt1_lon       = 12.587983317621767;
let punkt1_farve     = "red";      // fx "red", "blue" eller "#ff8800"
let punkt1_storrelse = 150;         // størrelse i pixels
let punkt1_billedfil = "Images/Grønningen.png";         // fx "ikon1.png". Tom = brug cirkel

let punkt1_billede;                // her gemmes billedet, når det er hentet                   

const topic = "Bænk"; //for sending messages
const afsenderID = "kort1";

//which pillow is clicked on
let activePillow = "none";

// Henter billedet til punkt 1 (hvis du har skrevet et filnavn)
function hentBilledePunkt1() {
  if (punkt1_billedfil != "") {
    loadImage(punkt1_billedfil, function (billede) {
      punkt1_billede = billede;
    });
  }
}

// Tegner punkt 1 på kortet
function tegnPunkt1() {
  // lat/lon bliver lavet om til x og y på skærmen
  let pos = kort.latLngToContainerPoint([punkt1_lat, punkt1_lon]);
  
  if (punkt1_billede) {
    //draw the image if it exists
    image(punkt1_billede, pos.x, pos.y, punkt1_storrelse + 100, punkt1_storrelse);
  } else {
    //otherwise draw a rectangle
    fill(punkt1_farve);
    stroke("white");
    strokeWeight(3);
    rect(pos.x, pos.y, punkt1_storrelse, punkt1_storrelse);
  }

  //show the info box if point 1 is clicked
  if (valgt == 1) {
    tegnInfoboks(punkt1_navn, punkt1_tekst, pos.x, pos.y);
    PillowClicked(3);

    setAmplitudePeople(peoplecount3);
    
    //manage the sounds
    if (!windSound.isPlaying()) { 
      windSound.loop();
    }

    if (busSound.isPlaying()) {
      busSound.stop();
    }

    if (shoppingSound.isPlaying()) {
      shoppingSound.stop();
    }
    if (!grønningenSound.isPlaying()) {
      grønningenSound.loop();
    }
  }
}

// check if point 1 is clicked
function klikPunkt1(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt1_lat, punkt1_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt1_storrelse / 2) {
    valgt = 1;
  }
}


// --------------------------------------------
//  Point 2
// --------------------------------------------

// info for point 2:
let punkt2_navn      = "Fields";
let punkt2_tekst     = "Indkøbscenter på Amager";
let punkt2_lat       = 55.63011694619102;
let punkt2_lon       = 12.576139744157004;
let punkt2_farve     = "blue";
let punkt2_storrelse = 150;
let punkt2_billedfil = "Images/Fields.png";

let punkt2_billede;

// get the image for point 2
function hentBilledePunkt2() {
  if (punkt2_billedfil != "") {
    loadImage(punkt2_billedfil, function (billede) {
      punkt2_billede = billede;
    });
  }
}

// draws point 2 on the map
function tegnPunkt2() {
  let pos = kort.latLngToContainerPoint([punkt2_lat, punkt2_lon]);

  if (punkt2_billede) {
    image(punkt2_billede, pos.x, pos.y, punkt2_storrelse + 100, punkt2_storrelse);
  } else {
    fill(punkt2_farve);
    stroke("white");
    strokeWeight(3);
    rect(pos.x, pos.y, punkt2_storrelse, punkt2_storrelse);
  }

  if (valgt == 2) {
    tegnInfoboks(punkt2_navn, punkt2_tekst, pos.x, pos.y);
    PillowClicked(1);  

    setAmplitudePeople(peoplecount1);
   
    if (windSound.isPlaying()) {
      windSound.stop();
    }

    if (busSound.isPlaying()) {
      busSound.stop();
  }

  if (!shoppingSound.isPlaying()) {
    shoppingSound.loop();
} 
  if (grønningenSound.isPlaying()) {
    grønningenSound.stop();
  }
}
}

// check if point 2 is clicked
function klikPunkt2(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt2_lat, punkt2_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt2_storrelse / 2) {
    valgt = 2;
  }
}


// --------------------------------------------
//  Point 3
// --------------------------------------------

//info for point 3:
let punkt3_navn      = "Busstop";
let punkt3_tekst     = "Busstoppested som ligger ved Røde Mellemvej";
let punkt3_lat       = 55.641975834404555;
let punkt3_lon       = 12.590878594965387;
let punkt3_farve     = "green";
let punkt3_storrelse = 150;
let punkt3_billedfil = "Images/BusStop.png";

let punkt3_billede;

// get image for point 3
function hentBilledePunkt3() {
  if (punkt3_billedfil != "") {
    loadImage(punkt3_billedfil, function (billede) {
      punkt3_billede = billede;
    });
  }
}

//draws point 3 on the map
function tegnPunkt3() {
  let pos = kort.latLngToContainerPoint([punkt3_lat, punkt3_lon]);

  if (punkt3_billede) {
    image(punkt3_billede, pos.x, pos.y, punkt3_storrelse + 100, punkt3_storrelse);
  } else {
    fill(punkt3_farve);
    stroke("white");
    strokeWeight(3);
    circle(pos.x, pos.y, punkt3_storrelse);
  }

  if (valgt == 3) {
    tegnInfoboks(punkt3_navn, punkt3_tekst, pos.x, pos.y);
    PillowClicked(2); 

    setAmplitudePeople(peoplecount2); // set amplitude based on peoplecount

    // manage the sounds
    if (!windSound.isPlaying()) {
      windSound.loop();
    }

    if (!busSound.isPlaying()) {
      busSound.loop();
  }

  if (shoppingSound.isPlaying()) {
    shoppingSound.stop();
}
  if (grønningenSound.isPlaying()) {
    grønningenSound.stop();
}
  }
}

// check if point 3 is clicked
function klikPunkt3(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt3_lat, punkt3_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt3_storrelse / 2) {
    valgt = 3;
  }
}

// --------------------------------------------
//  SETUP 
// --------------------------------------------

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight); 
  canvas.parent("holder");   // put the map on the canvas
  imageMode(CENTER);         // draw images from the center

// --------------------------------------------
// make the map
// --------------------------------------------
  kort = L.map("kort", {
    center: [55.6460416921581, 12.5855731215835],     // where the map begins
    zoom: 13.5,                                       // startzoom
    minZoom: 13.5,                                    // furthest out
    maxZoom: 19,                                    // furthest in
    maxBounds:[[55.622, 12.550], [55.668, 12.625]], // the area where you can be
    maxBoundsViscosity: 1                           // the map stops at the edges
  });

  // get the map tiles from Carto and add them to the map
  L.tileLayer("https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5a82_1_0800b9d2932aa7dcc04213ed", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
  }).addTo(kort);

  // when the map is clicked, call the function klikPaaKort
  kort.on("click", klikPaaKort);

  // get the images for the points
  hentBilledePunkt1();
  hentBilledePunkt2();
  hentBilledePunkt3();

  loadWeatherData(); 
  lastWeatherUpdate = millis();
}

function preload(){
  //load the sounds
  windSound = loadSound("Sounds/Wind.wav");
  busSound = loadSound("Sounds/busstop.wav");
  shoppingSound = loadSound("Sounds/shopping center.wav");
  grønningenSound = loadSound("Sounds/grønningen.wav");
  peopleWalkingSound = loadSound("Sounds/people walking.wav");
}


// --------------------------------------------
//  DRAW
// --------------------------------------------

function draw() {

  clear();   // make the canvas transparent so we can see the map
  
  tegnPunkt1();
  tegnPunkt2();
  tegnPunkt3();

  setAmplitudeWind();

  if (millis() - lastWeatherUpdate >= WEATHER_REFRESH_INTERVAL) { //load weather data every 30 minutes
  loadWeatherData();
  lastWeatherUpdate = millis();
}

// play the sound of people walking when a pillow is chosen
if (valgt != 0) {
  if (!peopleWalkingSound.isPlaying()) {
    peopleWalkingSound.loop();
  }
} 

// pause all sounds when no pillow is chosen
if (valgt == 0) {
  busSound.pause();
  shoppingSound.pause();
  grønningenSound.pause();
  windSound.pause();
  peopleWalkingSound.pause();
}

}

// --------------------------------------------
//  KLIK PÅ KORTET
// --------------------------------------------

function klikPaaKort(klik) {
  let musX = klik.containerPoint.x;
  let musY = klik.containerPoint.y;

  valgt = 0;   // nothing is choosen by default

  klikPunkt1(musX, musY);
  klikPunkt2(musX, musY);
  klikPunkt3(musX, musY);
}


// --------------------------------------------
//  INFOBOKS (the white box with text that appears when a point is clicked)
// --------------------------------------------

function tegnInfoboks(navn, tekst, x, y) {
  let boksX = x - 160;
  let boksY = y - 110;

  //constrain the box to the canvas
  boksX = constrain(boksX, 5, width - 325);
  boksY = constrain(boksY, 5, height - 85);

  fill("white");
  noStroke();
  rect(boksX, boksY, 320, 80, 8);

  fill("black");
  textSize(18);
  text(navn, boksX + 12, boksY + 30);

  textSize(14);
  text(tekst, boksX + 12, boksY + 56);
}

function mousePressed() { 
fullscreen(true);
}

function PillowClicked(valgtpude){
 if(activePillow != valgtpude) {
  activePillow = valgtpude;
  sender(activePillow);
 }
}