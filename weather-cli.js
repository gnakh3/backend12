#!/usr/bin/env node

const { Command } = require("commander");
const chalk = require("chalk");

const program = new Command();

program
  .name("weather-cli")
  .description("Weather CLI app")
  .version("1.0.0");

program
  .argument("<cityName>", "City name")
  .action(async (cityName) => {
    try {
      const apiKey = "895284fb2d2c50a520ea537456963d9c";
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`;

      const response = await fetch(url);

      if (!response.ok) {
        console.log(chalk.red("City not found"));
        return;
      }

      const data = await response.json();

      console.log(chalk.green("Weather information:"));
      console.log("City:", data.name);
      console.log("Country:", data.sys.country);
      console.log("Temperature:", data.main.temp + "°C");
      console.log("Feels like:", data.main.feels_like + "°C");
      console.log("Weather:", data.weather[0].description);
      console.log("Humidity:", data.main.humidity + "%");
      console.log("Wind speed:", data.wind.speed + " m/s");
    } catch (error) {
      console.log(chalk.red("Something went wrong"));
    }
  });

program.parse();