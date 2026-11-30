// ----MOJA 2024, 2026---------
#include <WiFi.h>
#include <MQTT.h> //v. 2.5.3
#include <ArduinoJson.h> //v. 7.4.3
#include <FastLED.h>

//_____DEFINE FROM PULTLIGHT_____
#define NUM_LEDS 10
#define DATA_PIN 23
#define PHOTO_PIN 36

// _____DEFINE FROM PILLOWLIGHTPATTERN_____
#define pillowLightPatternNumLEDS 144 
#define pillowLightPatternDATA_PIN 22
#define pillowLightpatternLength 18


// -- some needed global variables ---
WiFiClient net;
MQTTClient client(1024);
JsonDocument senderBuffer;
JsonDocument recieverBuffer;
// ------------------------------------

// ########### WIFI CONFIG ###########
const char ssid[] = "sensors";
const char pass[] = "FGeRiGzg";

  // ########### MQTT CONFIG ###########
  const String topic = "Bænk";
  const String senderID = "ESP3"; // Husk at ændre til den ESP du bruger!

  // ____VARIABLES FROM PULTLIGHT____

  int i = 0;
  int lux; //value for light sensor

  //farvekoder vi sender med mqtt
  int Red = 0;
  int Green = 0;
  int Yellow = 0;

  // millis variabel
  unsigned long previousMillis = 0;

  // variables for blending coloring
  unsigned long blendStartTime = 0;
  bool blendStarted = false;

  CRGB leds[NUM_LEDS]; 

  // ____VARIABLES FROM PILLOWLIGHTPATTERN____

  CRGB ColorPattern[pillowLightpatternLength] = {
    CRGB(0,0, 255),  CRGB(0,0,255),   CRGB(0,0,255),   // blå
    CRGB(0,0,255),   CRGB(0,0,255),   CRGB(0,0,255),   // blå
    CRGB(0,255,0),   CRGB(0,255,0),   CRGB(0,255,0),   // grøn
    CRGB(0,255,0),   CRGB(0,255,0),   CRGB(0,255,0),   // grøn
    CRGB(255,0,0),   CRGB(255,0,0),   CRGB(255,0,0),   // rød
    CRGB(255,0,0),   CRGB(255,0,0),   CRGB(255,0,0)    // rød
  };

  CRGB pillowLeds[pillowLightPatternNumLEDS]; // rgb leds for pudens lys 
    
  int x = 0; // En variable til at gemme hvor meget hver pixel har flyttet sig pr loop
  int speed = 0;
  int peopleCount = 0;
  CRGB environmentColor_1[18]; // farver for pude 1 med et møster på 18x8 farver 
  CRGB environmentColor_2[18]; // farver for pude 2 med et møster på 18x8 farver 
  CRGB environmentColor_3[18]; // farver for pude 3 med et møster på 18x8 farver 
  int peopleCount_1; //variable for peoplecount kamera 1 
  int peopleCount_2; //variable for peoplecount kamera 2
  int peopleCount_3; //variable for peoplecount kamera 3
  bool colorSaved = false;
  int placering = 0;


  // ________NOW FOLLOWS MAIN PROGRAMS______

  void setup() {
    Serial.begin(9600);
    WiFi.begin(ssid, pass);
    connectWifi();
    connectMQTT();
    pultLightSetup();
    pillowLightPatternSetup();
  }

  void loop() {
  client.loop();
  pultLightloop(); //main loop for the pult 
  if (placering == 1){
    peopleCount = peopleCount_1;
pillowLightPatternloop(environmentColor_1); //fields
  }
   else if (placering == 2){
    peopleCount = peopleCount_2;
pillowLightPatternloop(environmentColor_2); //busstop
  }
  else if (placering == 3){
  peopleCount = peopleCount_3;
pillowLightPatternloop(environmentColor_3); //grønningen
  }
  FastLED.show();
  //for(int i=0; i<environmentColor.length(); i++){
  //Serial.println(environmentColor[i]);
  //}
  //Serial.println(peopleCount);
  }
