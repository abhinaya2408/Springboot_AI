FROM eclipse-temurin:25-jdk-jammy AS build

WORKDIR /app

COPY .mvn .mvn
COPY mvnw pom.xml ./

RUN chmod +x mvnw

COPY src src

ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

RUN ./mvnw -B clean package -DskipTests

RUN ./mvnw -B exec:java \
    -Dexec.mainClass=com.microsoft.playwright.CLI \
    -Dexec.args="install --with-deps chromium"

EXPOSE 8080

CMD ["java", "-jar", "target/CookieLens-0.0.1-SNAPSHOT.jar"]