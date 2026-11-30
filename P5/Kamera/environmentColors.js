let maxEnvironmentColors = 18; // maximum number of colors to store in environmentColors array
let environmentColors = []; //to hold the dominant colors of the objects in the environment
let environmentColorsSent = false; //to indicate if environment colors have been sent

function storeEnvironmentColors() {
  //Makes sure we only store colors if environmentColors is empty, and we have exactly 12 new colors ready in detectedColors:
  if (environmentColors.length === 0 && detectedColors.length === maxEnvironmentColors) {
    environmentColors = [...detectedColors]; //stores the detected colors into environmentColors
    
    //printing the colors we want to send to the arduino
    console.log("the 18 colors sendt to the arduino:");
    for (let i = 0; i < environmentColors.length; i++) {
      let c = environmentColors[i];
      console.log(`Farve ${i+1}: R=${red(c)}, G=${green(c)}, B=${blue(c)}`);
    }
  }
}

function sendEnvironmentColors() {
  if (environmentColors.length === maxEnvironmentColors && !environmentColorsSent) {
  environmentColorsSent= true;
  console.log("Sender 18 farver:", environmentColors);
  sender(environmentColors);
}
}

function refreshEnvironmentColors() {
detectedColors = [];  // tømmer kun det array som finder farver ikke det som sender dem 
findEnvironmentColors();  //Function on findfarver.js, that finds and stores the 18 colors in detectedColors array
//drawDetectedColors();     //Function on findfarver.js, that draws the detected colors in the top 

//Først når alle 18 nye farver er klar, overskriver vi og sender dem:
  if (detectedColors.length === maxEnvironmentColors) { 
  environmentColors = [...detectedColors]; // kopiér de nye farver over i det array der sendes
 environmentColorsSent= false; // vi har ikke sendt endnu 
sendEnvironmentColors();  
}
}