// -- HANDLE WHEN A MESSAGE ARRIVES----------------

client.on("message", modtager);

function modtager(topic, modtagetBesked) {
    let modtagerBuffer = JSON.parse(modtagetBesked);
    console.log(modtagerBuffer);


    let afsender = modtagerBuffer.from;

if (afsender == "Camera1") {
    if (Number.isInteger(modtagerBuffer.val)) {
        peoplecount1 = modtagerBuffer.val;
    }
}

if (afsender == "Camera2") {
    if (Number.isInteger(modtagerBuffer.val)) {
        peoplecount2 = modtagerBuffer.val;
    }
}

if (afsender == "Camera3") {
    if (Number.isInteger(modtagerBuffer.val)) {
        peoplecount3 = modtagerBuffer.val;
    }
}

}
