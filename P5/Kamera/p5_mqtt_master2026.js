// (modellen hentes i cocoSetup(), så der er ingen preload her)
const topic = "Bænk";
//const afsenderID = "Camera1";
const afsenderID = "Camera2";
//const afsenderID = "Camera3";
//varibales for object detecter 
let video; 
let detector;
let detectorReady = false;
let detections = []; 
let itemCount=0;
let previousCount=0;
let itemToCount="person"; //you can change this into any of the 80 object-types
// here coco preload ends 

//MILLIS 

const PEOPLE_COUNT_REFRESH_INTERVAL = 10000; // every 10 seconds
let lastPeopleCountUpdate = 0;

const COLOR_DETECT_REFRESH_INTERVAL = 300000; // every 10 seconds
let lastColorUpdate = 0;
let firstColorsDone = false; //skal bruges til at sætte farvene første gang

function setup() {
  cocoSetup(); 
}

function draw() {
 cocoDraw();
} 

