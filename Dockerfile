# Stage 1: Build the React frontend
FROM node:20 AS frontend-build
WORKDIR /app/frontend
COPY campusconnect/package*.json ./
RUN npm install
COPY campusconnect/ ./
RUN npm run build

# Stage 2: Build the Spring Boot backend
FROM maven:3.9.6-eclipse-temurin-17 AS backend-build
WORKDIR /app/backend
COPY campusconnect-backend/pom.xml ./
COPY campusconnect-backend/src ./src

# Copy the frontend build output directly into the Spring Boot static resources folder
# so they are served together on port 8080.
RUN mkdir -p ./src/main/resources/static
COPY --from=frontend-build /app/frontend/dist ./src/main/resources/static

# Package the application into a single JAR
RUN mvn clean package -DskipTests

# Stage 3: Run the combined application
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=backend-build /app/backend/target/*.jar app.jar
EXPOSE 8080

# Environment variables that should be injected at runtime
ENV SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/campusconnectdb
ENV SPRING_DATASOURCE_USERNAME=postgres
ENV SPRING_DATASOURCE_PASSWORD=password
ENV DB_PASSWORD=password

ENTRYPOINT ["java", "-jar", "app.jar"]
