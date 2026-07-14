const firstNumber = 0.1;
const secondNumber = 0.2;
const correctSum = Number((firstNumber + secondNumber).toFixed(10));
console.log(`${firstNumber} + ${secondNumber} = ${correctSum}`);

const stringValue = "1";
const numericValue = 2;
const convertedSum = Number(stringValue) + numericValue;
console.log(`${stringValue} + ${numericValue} = ${convertedSum}`);

const flashDriveGb = Number(prompt("Ємність флешки в ГБ:"));

if (!Number.isNaN(flashDriveGb) && flashDriveGb > 0) {
  const flashDriveMb = flashDriveGb * 1024;
  const fileSizeMb = 820;
  const filesCount = Math.floor(flashDriveMb / fileSizeMb);

  alert(`На флешку вміститься ${filesCount} файл/файлів розміром ${fileSizeMb} МБ.`);
} else {
  alert("Число не є коректним.");
}
