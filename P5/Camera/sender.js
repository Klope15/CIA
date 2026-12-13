// -- HANDLE WHEN YOU SEND A MESSAGE----------------


function sender(x) {
  // check if x is an array or a single value
  if (Array.isArray(x)) {
    console.log("-> SENDER FARVE-ARRAY TIL ARDUINO:", x);
  } else {
    console.log("-> SENDER ITEMCOUNT TIL ARDUINO:", x);
  }

  let besked = {
    from: afsenderID, 
    val: x
  };
  
  client.publish(topic, JSON.stringify(besked));
}