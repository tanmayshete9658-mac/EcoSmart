#include <Servo.h>   // Include servo library

#define trigPin 10
#define echoPin 11
#define servoPin 9   // Servo motor connected to pin 9

Servo myservo;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  myservo.attach(servoPin);
  myservo.write(0);  // initial position (lid closed)
}

void loop() {
  // Send ultrasonic pulse
  digitalWrite(trigPin, LOW);
  delayMicroseconds(10);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(2);
  digitalWrite(trigPin, LOW);

  // Measure echo
  long duration = pulseIn(echoPin, HIGH, 30000);
  if (duration == 0) {
    Serial.println("⚠️ No echo");
  } else {
    int distance = duration * 0.034 / 2;
    Serial.print("Distance: ");
    Serial.print(distance);
    Serial.println(" cm");

    // Servo control condition
    if (distance <= 15) {
      myservo.write(80);   // open lid
      delay(10000);         // keep open for 2 seconds
      myservo.write(0);    // close lid
    } 
  }

  delay(500);
}
