void pillowLightPatternSetup() {
  FastLED.addLeds<NEOPIXEL, pillowLightPatternDATA_PIN>(pillowLeds, pillowLightPatternNumLEDS); //setup for LED's on the bottom
}

void pillowLightPatternloop(CRGB environmentColor[]) {

  speed = map(peopleCount, 1, 10, 500, 5); //how fast each pixel moved based on people detected (the more people the faster it moves)

  if (millis() - previousMillis >= speed) {
    previousMillis = millis();

    for (int i = 0; i < pillowLightPatternNumLEDS; i++) {
      int pixPos = (i + x) % pillowLightPatternNumLEDS;

      pillowLeds[pixPos] = environmentColor[i % pillowLightpatternLength];
    }

    x++;
  }
}
