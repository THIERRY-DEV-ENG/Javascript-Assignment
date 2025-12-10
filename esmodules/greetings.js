export function greet(name, time) {
  if (time < 12) return `Good morning, ${name}!`;
  if (time < 18) return `Good afternoon, ${name}!`;
  return `Good evening, ${name}!`;
}

