#include "DHT11.h"

const int PIN_LDR = 16;

void setup(){
  Serial.begin(9600);
  pinMode(PIN_LDR, INPUT);
}

float getLight(){
  float resistance_sensor;
  float lux;
  int initialSensorValue = analogRead(PIN_LDR);
  resistance_sensor=(float)(1023-initialSensorValue)*10/initialSensorValue;
  lux = 325 * pow(resistance_sensor, -1.4);
  return lux;
}

void loop(){
  float temperature, light, humidity;
  unsigned long timestamp;

  temperature = DHT11.getTemperature();
  light = getLight();
  humidity = DHT11.getHumidity();

  Serial.print(String(temperature) + "," + String(light) + "," + String(humidity));
  Serial.println();


  delay(500);
}