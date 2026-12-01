// Leaflet tegner kortet. p5.js tegner punkterne ovenpå


// --------------------------------------------
//  FÆLLES VARIABLER
// --------------------------------------------

let kort;        // selve kortet
let valgt = 0;   // hvilket punkt er der klikket på? 0 = ingen, 1, 2 eller 3
let peoplecount1 = 0; // number of people around pillows
let peoplecount2 = 0;
let peoplecount3 = 0;


// --------------------------------------------
// MillisUpdate
// --------------------------------------------
const WEATHER_REFRESH_INTERVAL = 1800000; // every 30 minutes 
let lastWeatherUpdate = 0;

// --------------------------------------------
//  PUNKT 1
// --------------------------------------------

// rettelser til punkt 1:
let punkt1_navn      = "Grønningen";
let punkt1_tekst     = "Park og grønne områder på Amager";
let punkt1_lat       = 55.66027925893464;   
let punkt1_lon       = 12.587983317621767;
let punkt1_farve     = "red";      // fx "red", "blue" eller "#ff8800"
let punkt1_storrelse = 150;         // størrelse i pixels
let punkt1_billedfil = "Images/Grønningen.png";         // fx "ikon1.png". Tom = brug cirkel

let punkt1_billede;                // her gemmes billedet, når det er hentet
let theta1 = 0;    
let theta2 = 0;
let theta3 = 0;                     

const topic = "Bænk"; //for sending messages
const afsenderID = "kort1";

// Which pillow has a person on it
let esp1Active = 1;
let esp2Active = 0;
let esp3Active = 0;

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
  
  if (esp1Active > 0) {
  punkt1_storrelse = 115 + punkt1_storrelse * sin(theta1)*0.5;
  theta1 += 0.05;
  } else {
  punkt1_storrelse = 150;
  theta1 = 0;
  }
  

  if (punkt1_billede) {
    // Der er et billede: tegn det
    image(punkt1_billede, pos.x, pos.y, punkt1_storrelse + 100, punkt1_storrelse);
  } else {
    // Ellers: tegn en cirkel
    fill(punkt1_farve);
    stroke("white");
    strokeWeight(3);
    rect(pos.x, pos.y, punkt1_storrelse, punkt1_storrelse);
  }

  // Vis tekstboksen, hvis punkt 1 er valgt og spil lyden
  if (valgt == 1) {
    tegnInfoboks(punkt1_navn, punkt1_tekst, pos.x, pos.y);
    PillowClicked(3);

    setAmplitudePeople(peoplecount3);
    
    if (!windSound.isPlaying()) { // kun spil lyd knyttet til stedet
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

// Tjekker om der blev klikket på punkt 1
function klikPunkt1(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt1_lat, punkt1_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt1_storrelse / 2) {
    valgt = 1;
  }
}


// --------------------------------------------
//  PUNKT 2
// --------------------------------------------

// rettelser til punkt 2:
let punkt2_navn      = "Fields";
let punkt2_tekst     = "Indkøbscenter på Amager";
let punkt2_lat       = 55.63011694619102;
let punkt2_lon       = 12.576139744157004;
let punkt2_farve     = "blue";
let punkt2_storrelse = 150;
let punkt2_billedfil = "Images/Fields.png";

let punkt2_billede;

// Henter billedet til punkt 2 (hvis du har skrevet et filnavn)
function hentBilledePunkt2() {
  if (punkt2_billedfil != "") {
    loadImage(punkt2_billedfil, function (billede) {
      punkt2_billede = billede;
    });
  }
}

// Tegner punkt 2 på kortet
function tegnPunkt2() {
  let pos = kort.latLngToContainerPoint([punkt2_lat, punkt2_lon]);

   if (esp2Active > 0) {
  punkt2_storrelse = 115 + punkt2_storrelse * sin(theta2)*0.5;
  theta2 += 0.05;
  } else {
  punkt2_storrelse = 150;
  theta2 = 0;

  }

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

// Tjekker om der blev klikket på punkt 2
function klikPunkt2(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt2_lat, punkt2_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt2_storrelse / 2) {
    valgt = 2;
  }
}


// --------------------------------------------
//  PUNKT 3
// --------------------------------------------

// rettelser til punkt 3:
let punkt3_navn      = "Busstop";
let punkt3_tekst     = "Busstoppested som ligger ved Røde Mellemvej";
let punkt3_lat       = 55.641975834404555;
let punkt3_lon       = 12.590878594965387;
let punkt3_farve     = "green";
let punkt3_storrelse = 150;
let punkt3_billedfil = "Images/BusStop.png";

let punkt3_billede;

// Henter billedet til punkt 3 (hvis du har skrevet et filnavn)
function hentBilledePunkt3() {
  if (punkt3_billedfil != "") {
    loadImage(punkt3_billedfil, function (billede) {
      punkt3_billede = billede;
    });
  }
}

// Tegner punkt 3 på kortet
function tegnPunkt3() {
  let pos = kort.latLngToContainerPoint([punkt3_lat, punkt3_lon]);

   if (esp3Active > 0) {
  punkt3_storrelse = 115 + punkt3_storrelse * sin(theta3)*0.5;
  theta3 += 0.05;
  } else {
  punkt3_storrelse = 150;
  theta3 = 0;
  }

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

    setAmplitudePeople(peoplecount2); // set amplitude based on people count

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

// Tjekker om der blev klikket på punkt 3
function klikPunkt3(musX, musY) {
  let pos = kort.latLngToContainerPoint([punkt3_lat, punkt3_lon]);
  let afstand = dist(musX, musY, pos.x, pos.y);

  if (afstand < punkt3_storrelse / 2) {
    valgt = 3;
  }
}

/*
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  kort.invalidateSize();   // fortæller Leaflet at kortet skal opdateres
}
  */

// --------------------------------------------
//  SETUP 
// --------------------------------------------

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);   // lav et canvas der fylder hele skærmen
  canvas.parent("holder");   // læg canvasset oven på kortet
  imageMode(CENTER);         // billeder tegnes ud fra deres midte

// --------------------------------------------
// Lav kortet
// --------------------------------------------
  kort = L.map("kort", {
    center: [55.6460416921581, 12.5855731215835],                       // hvor kortet starter
    zoom: 13.5,                                       // startzoom
    minZoom: 13.5,                                    // længst ude
    maxZoom: 19,                                    // længst inde
    maxBounds:[[55.622, 12.550], [55.668, 12.625]], // området man kan være i
    maxBoundsViscosity: 1                           // kortet stopper ved kanten
  });

  // Hent kortbillederne fra CARTO (det sidste i linket er din nøgle)
  L.tileLayer("https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5a82_1_0800b9d2932aa7dcc04213ed", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
  }).addTo(kort);

  // Når der klikkes på kortet, skal funktionen klikPaaKort køre
  kort.on("click", klikPaaKort);

  // Hent billeder til punkterne (hvis der er skrevet filnavne)
  hentBilledePunkt1();
  hentBilledePunkt2();
  hentBilledePunkt3();

  loadWeatherData();   // hent vejret for de tre punkter
  lastWeatherUpdate = millis();
}

function preload(){
  windSound = loadSound("Sounds/Wind.wav");
  busSound = loadSound("Sounds/busstop.wav");
  shoppingSound = loadSound("Sounds/shopping center.wav");
  grønningenSound = loadSound("Sounds/grønningen.wav");
  peopleWalkingSound = loadSound("Sounds/people walking.wav");
}


// --------------------------------------------
//  DRAW (kører hele tiden)
// --------------------------------------------

function draw() {

  clear();   // gør canvasset gennemsigtigt, så man kan se kortet
  
  tegnPunkt1();
  tegnPunkt2();
  tegnPunkt3();

  setAmplitudeWind();

  if (millis() - lastWeatherUpdate >= WEATHER_REFRESH_INTERVAL) { //vi loader vejret igen hvert 30. minut
  loadWeatherData();
  lastWeatherUpdate = millis();
}

// play the sound of people walking when a pillow is chosen
if (valgt != 0) {
  if (!peopleWalkingSound.isPlaying()) {
    peopleWalkingSound.loop();
  }
} 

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
  // Hvor på skærmen blev der klikket?
  let musX = klik.containerPoint.x;
  let musY = klik.containerPoint.y;

  valgt = 0;   // start med at intet er valgt

  klikPunkt1(musX, musY);
  klikPunkt2(musX, musY);
  klikPunkt3(musX, musY);
}


// --------------------------------------------
//  INFOBOKS (den hvide boks med navn og tekst, lige over punktet)
// --------------------------------------------

function tegnInfoboks(navn, tekst, x, y) {
  // Boksen placeres lige over punktet (x, y)
  let boksX = x - 160;
  let boksY = y - 110;

  // Hold boksen inde på canvasset
  boksX = constrain(boksX, 5, width - 325);
  boksY = constrain(boksY, 5, height - 85);

  // Hvid boks
  fill("white");
  noStroke();
  rect(boksX, boksY, 320, 80, 8);

  // Navn
  fill("black");
  textSize(18);
  text(navn, boksX + 12, boksY + 30);

  // Tekst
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