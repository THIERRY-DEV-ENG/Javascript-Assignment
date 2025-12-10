export function convertTemp(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  let label = "Cold";
  if (celsius > 30) label = "Hot";
  else if (celsius >= 15) label = "Warm";

  return `${celsius}°C = ${fahrenheit}°F (${label})`;
}
