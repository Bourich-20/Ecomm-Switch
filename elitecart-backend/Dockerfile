
# ==========================================
# BUILD STAGE
# ==========================================
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

# Copy Maven configuration
COPY pom.xml .

# Download dependencies first (Docker cache)
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build Spring Boot application
RUN mvn clean package -DskipTests -B


# ==========================================
# RUNTIME STAGE
# ==========================================
FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

# Create non-root user
RUN addgroup -S spring && \
    adduser -S spring -G spring

# Create product upload directory
RUN mkdir -p /app/uploads/products && \
    chown -R spring:spring /app/uploads

# Copy generated JAR
COPY --from=build --chown=spring:spring \
    /app/target/elitecart-backend.jar \
    /app/app.jar

# Run as non-root user
USER spring

# Backend port
EXPOSE 8080

# JVM memory configuration
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=60.0 -XX:InitialRAMPercentage=20.0 -Djava.security.egd=file:/dev/./urandom"

# Start application
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
