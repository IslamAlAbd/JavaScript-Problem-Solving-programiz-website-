const checkPassOrFail = (marks) => (marks >= 40) ? "Pass": "Fail";

const roundOff = (num, ndigits) => num.toFixed(ndigits);

const degreesToRadians = (degrees) => {
    let radians = (Math.PI / 180) * degrees;
    return radians.toFixed(3);
}

const findLargest = (num1, num2) => {
    if(num1 > num2)
        return num1;
    else if (num1 < num2)
        return num2;
    else return num1;
}

const addNumbers = (num1, num2) => num1 + num2;

const convertHoursToMinutes = (hours) => hours*60;

const isGreaterThanFive = (num) => num > 5 ? "Yes" : "No";

const calculateDiscount = (originalPrice, discountedPrice) => originalPrice - discountedPrice;

const isDivisibleByFive = (num) => num % 5 ===0 ? "Yes" : "No";

const checkOddOrEven = (num) => num % 2 === 0 ? "Even" : "Odd";
    
const checkVotingEligibility = (age) => age > 18 ? "Eligible" : "Not Eligible";

const doubleNumber = (num) => num * 2;

const calculateTotalResistance = (R1, R2, R3) => R1 + R2 + R3;

const  minutesToSeconds = (minutes) => minutes * 60;

const metersToCm = (meters) => meters * 100;

const checkNegative = (num) => (num < 0) ? "Negative" : "Not Negative";

const findSmallest = (num1, num2) => (num1 > num2) ? num2 : num1;

const calculateCenter = (r) => (Math.PI * r * 2).toFixed(3); 

const calculateTriangleArea = (base, height) => 0.5 * base * height; 

const calculateSum = (num1, num2, num3) => num1 + num2 + num3;

const scottishScreaming = (str) => str.toUpperCase();

const calculateCubeVolume = (length) => length ** 3;

const checkChars = (s) => (s[0] === s[s.length - 1]) ? "true" : "false";

const evaluateDivision = (num1, num2) => {
    if(num2 === 0) return "undefined";
    else return (num1 / num2).toFixed(2);
}

const checkSumLessThanThird = (num1, num2, num3) => (num1 + num2 < num3) ? "true" : "false";

const calculateSimpleInterest = (principal, rate, time) => (principal * rate * time) / 100;

const triple = (num) => num * 3;

const calculateSquareRoot = (num) => Math.sqrt(num);

const calculateCircleArea = (radius) => Math.PI * radius * radius;

const calculateProduct = (num1, num2) => num1 * num2;

const calculateCubeDiagonal = (side) => Math.sqrt(3) * side;

const calculateStellaOctangula = (n) => n * ((2 * n * n) - 1);

const calculateCarriageCapacity = (seats, standingRoom) => seats + standingRoom;

const splitBill = (totalBill, numberOfFriends) => totalBill / numberOfFriends;

const calculateProbability = (totalThrows, successfulThrows) => successfulThrows / totalThrows;

const concatenateStrings = (str1, str2) => str1 + str2;

const calculateBonus = (baseSalary, bonusRate) => baseSalary * (bonusRate / 100);

const pentagonalNumber = (n) => n * (3 * n - 1) / 2;

const numberOfTrips = (passenger) => 12 / passenger;

const ageToDays = (age) => age * 365;

const calculateStarNumber = (n) => 6 * n * (n - 1) + 1;

const calculateBMI = (weight, height) => weight / (height ** 2);

const getFirstElement = (arr) => arr[0];

const calculateLog = (num, base) => Math.log10(num) / Math.log10(base);

const findRemainder = (num1, num2) => num1 % num2;

const calculatePower = (base, exponent) => Math.pow(base, exponent);

const calculateProfitLoss = (sellingPrice, costPrice) => {
    let result = sellingPrice - costPrice;
    if(result > 0) return "Profit";
    else if (result < 0) return "Loss";
    else return "Break-even";
}
