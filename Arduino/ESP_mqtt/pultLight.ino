int lastSent = -1;  // remember what we sent last (-1 ensures that first value is always send even if's 0)
int lastCount = 0;   // remember how many ESP's where previously on

void pultLightSetup() {
  FastLED.addLeds<NEOPIXEL, DATA_PIN>(leds, NUM_LEDS); //setup for LED's next to screen
}

void pultLightloop() {
  personOnPillow();
  updateLED();
}

// send 255 when someone sit's on the pillow and 0 when no one is sitting (only when a change happens)
void personOnPillow() {
  int val = 0;
  if (analogRead(PHOTO_PIN) < 1000){  //if the analog value we read from the light sensor is under 1000, someone sitting on the pillow
    val = 255;
    }

  if (val != lastSent) {
    sender(val);
    lastSent = val;
  }
}

void updateLED() {
  int count = (Red > 0) + (Yellow > 0) + (Green > 0);   // the amount of ESP's that are on

  if (count != lastCount) {
    blendStartTime = millis(); // time restarts
    lastCount = count; // remember new count
  }

  // after 6 seconds, the colors mix over 4 seconds
  int amount = 0; // amount is how much is blended (0 = 100% first color, 128 = 50% each color, 255 = 100% second color)
  if (count >= 2) {
    amount = map(millis() - blendStartTime, 6000, 10000, 0, 255); // after 6 seconds they transition from 0% blended into 100% blended
    amount = constrain(amount, 0, 255); // make sure amount doesn't excced 0 or 255.
  }

  CRGB red    = CRGB(255, 0, 0);
  CRGB yellow = CRGB(255, 150, 0);
  CRGB green  = CRGB(0, 255, 0);

  //choose the color mixed into base which esp's are on
  CRGB mix = CRGB::Black;
  if (Red > 0 && Yellow > 0 && Green > 0) mix = CRGB(255, 255, 255); // all three = white
  else if (Red > 0 && Yellow > 0)         mix = CRGB(255, 50, 0);    // red + yellow = orange
  else if (Red > 0 && Green > 0)          mix = CRGB(170, 255, 0);   // red + green = greenish yellow
  else if (Yellow > 0 && Green > 0)       mix = CRGB(0, 255, 100);   // yellow + green = mintish green

  fill_solid(leds, NUM_LEDS, CRGB::Black);   // turn off the strips first (make the pixels blakc)
  //which color and position on the strip
  if (Red > 0)    fill_solid(&leds[0], 3, blend(red, mix, amount));
  if (Yellow > 0) fill_solid(&leds[3], 3, blend(yellow, mix, amount));
  if (Green > 0)  fill_solid(&leds[6], 4, blend(green, mix, amount));
}