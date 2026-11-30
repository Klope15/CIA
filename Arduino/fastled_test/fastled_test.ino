#include <FastLED.h>

#define NUM_LEDS 10 // 10 for top, 114, for bottom
#define DATA_PIN 23 // 23 for top, 22 for bottom

CRGB leds[NUM_LEDS];

void setup() {
 FastLED.addLeds<NEOPIXEL, DATA_PIN>(leds, NUM_LEDS);

}

void loop() {

  for(int i = 0; i < NUM_LEDS; i++){
    leds[i] = CRGB(0, 0, 255);
  }
  FastLED.show();
  delay(1000);

  for(int i = 0; i < NUM_LEDS; i++){
    leds[i] = CRGB(0, 0, 0);
  }
  FastLED.show();
  delay(1000);
}
