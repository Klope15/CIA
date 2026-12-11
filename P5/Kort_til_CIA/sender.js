// -- HANDLE WHEN YOU SEND A MESSAGE----------------


function sender(x) {

  let besked = {
    from: afsenderID, 
    val: x
  };
  
  client.publish(topic, JSON.stringify(besked));
}