#!/bin/bash
mvn dependency:get -Dartifact=org.projectlombok:lombok:1.18.30
java -jar /root/.m2/repository/org/projectlombok/lombok/1.18.30/lombok-1.18.30.jar delombok src/main/java -d src/main/java-delomboked
