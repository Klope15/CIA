let comparisonPalette =[]; // array to hold the colors we want to compare against (the colors we want to show in the leds)
let detectedColors = []; // array to hold the colors detected in the environment

function setupComparisonPalette() {
  comparisonPalette = [
  [ 10,  70, 255], // Clear sky – light blue
  [  0,  10, 255], // Deep sea – dark blue
  [  0, 140, 170], // Fjord – turquoise
  [  0, 255,  70], // Ocean green – fresh mint
  [  5, 220,  10], // Grass – clear green
  [  0,  90,   8], // Forest – deep green
  [255,  30,   0], // Sunset – orange
  [180,  12,   2], // Bricks – warm red
  [255,   0,  40], // Rose – strong pink
  [110,  40, 255], // Heath – soft purple
  [ 60,   0, 255], // Twilight – violet
  [ 10,   0, 120], // Night sky – deep indigo
]
}

function colorDistance(c1, c2) { //function to calculate the distance between two colors in RGB space
  let rDifference = red(c1) - red(c2); 
  let gDifference = green(c1) - green(c2);
  let bDifference = blue(c1) - blue(c2);
  let totalColorDifference = sqrt(rDifference * rDifference + gDifference * gDifference + bDifference * bDifference); // tager summen af forskellen mellem de 3 farver og finder kvadratroden af summen
  return totalColorDifference;
}

function findEnvironmentColors() {
 //if we have already found 18 colors stop
  if (detectedColors.length === maxEnvironmentColors) {
    return; 
  }

  // let's wait for 10 seconds before starting to find colors, to give the camera time to adjust to the environment
  if (millis() < 10000) {
    return; 
  }
  detectedColors = []; //clear the array

  //loop 18 times to find 18 colors
  for (let i = 0; i < maxEnvironmentColors ; i++) {
    let sampleX = floor(random(video.width)); //tager en random x-værdi
    let sampleY = floor(random(video.height)); //tager en random y-værdi
    
    //find the colors for the 18 points
    let currentPixelColor = video.get(sampleX, sampleY);

    let shortestDistance = Infinity; //set to infity so we can find the shortest distance to a color in comparisonPalette
    let closestPaletteIndex = 0; 

  
    // compare the colors found to each color in the comparison palette to find the closest color. 
    for (let j = 0; j < comparisonPalette.length; j++) {
      let distanceToPaletteColor = colorDistance(currentPixelColor, comparisonPalette[j]); 
      if (distanceToPaletteColor < shortestDistance) {
        shortestDistance = distanceToPaletteColor; 
        closestPaletteIndex = j; 
      }
    }
    
    //add the closest color to the detectedColors array
    detectedColors.push(comparisonPalette[closestPaletteIndex]);
  }
}

//draw the detected colors in the top of the canvas
function drawDetectedColors() {
  let boxWidth = width / maxEnvironmentColors; 
  for (let i = 0; i < detectedColors.length; i++) {
    fill(detectedColors[i]);
    stroke(0);
    strokeWeight(1);
    rect(i * boxWidth, 0, boxWidth, 40); 
  }
}
