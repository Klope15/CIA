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
  const String senderID = "ESP1"; // Husk at ændre til den ESP du bruger!

  // ____VARIABLES FROM PULTLIGHT____

  int i = 0;
  int lux; //value for light sensor

  //relic leftover from when sended actual color values. Now they more act like on or off for the esp's
  int Red = 0;
  int Green = 0;
  int Yellow = 0;

  // millis variable
  unsigned long previousMillis = 0;

  // variables for blending coloring
  unsigned long blendStartTime = 0;
  bool blendStarted = false;

  CRGB leds[NUM_LEDS]; 

  // ____VARIABLES FROM PILLOWLIGHTPATTERN____

  CRGB ColorPattern[pillowLightpatternLength] = {
    CRGB(0,0, 255),  CRGB(0,0,255),   CRGB(0,0,255),   // blue
    CRGB(0,0,255),   CRGB(0,0,255),   CRGB(0,0,255),   // blue
    CRGB(0,255,0),   CRGB(0,255,0),   CRGB(0,255,0),   // green
    CRGB(0,255,0),   CRGB(0,255,0),   CRGB(0,255,0),   // green
    CRGB(255,0,0),   CRGB(255,0,0),   CRGB(255,0,0),   // reed
    CRGB(255,0,0),   CRGB(255,0,0),   CRGB(255,0,0)    // reed
  };

  CRGB pillowLeds[pillowLightPatternNumLEDS]; // rbg leds for the pillows light
    
  int x = 0; //Variable to save how much each pixel has moved
  int speed = 0;
  int peopleCount = 0;
  CRGB environmentColor_1[18]; // colors for the pillows with a 18x8 pattern
  CRGB environmentColor_2[18]; 
  CRGB environmentColor_3[18];  
  int peopleCount_1; //variables for peoplecount from different camera's 
  int peopleCount_2; 
  int peopleCount_3; 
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
  pultLightloop(); //main loop for the leds on the top
  if (placering == 1){
    peopleCount = peopleCount_1;
pillowLightPatternloop(environmentColor_1); //show color from fields if visited
  }
   else if (placering == 2){
    peopleCount = peopleCount_2;
pillowLightPatternloop(environmentColor_2); //shows color from buss top if visited
  }
  else if (placering == 3){
  peopleCount = peopleCount_3;
pillowLightPatternloop(environmentColor_3); //show color form Grønningen if visited
  }
  FastLED.show();