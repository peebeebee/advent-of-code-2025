export function calculateZeroTurns(inputRaw: string, startingPoint: number = 50) {
  const inputArr = inputRaw.trim().split('\n');
  let total = 50;
  let amountOfZeroTurns = 0;
  for (const line of inputArr) {
    const number = Number(line.trim().replace('L', '-').replace('R', '+'));
    console.log('number:', number);
    for(let i = 0; i < Math.abs(number); i++) {
      total += number > 0 ? 1 : -1;
      if (total % 100 === 0) {
        amountOfZeroTurns += 1;
      }
    };
  }
  return amountOfZeroTurns;
};

const input = await Deno.readTextFile("01-00.ts");
const result = calculateZeroTurns(input);
console.log('result:', result);

