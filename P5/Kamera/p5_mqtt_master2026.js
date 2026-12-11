// the model is fetched in cocoSetup() so no preload is needed
const topic = "Bænk";
//const afsenderID = "Camera1";
const afsenderID = "Camera2";  //change this to the camera you are using
//const afsenderID = "Camera3";

//varibales for object detecter 
let video; 
let detector;
let detectorReady = false;
let detections = []; 
let itemCount=0;
let previousCount=0;
let itemToCount="person"; //you can change this into any of the 80 object-types

//MILLIS 

const PEOPLE_COUNT_REFRESH_INTERVAL = 10000; // every 10 seconds
let lastPeopleCountUpdate = 0;

const COLOR_DETECT_REFRESH_INTERVAL = 300000; // every 5 minutes
let lastColorUpdate = 0;
let firstColorsDone = false; //need to find the first colors 

function setup() {
  cocoSetup(); 
}

function draw() {
 cocoDraw();
} 

