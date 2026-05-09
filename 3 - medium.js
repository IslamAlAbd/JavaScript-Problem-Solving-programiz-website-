const replaceSmiley = (input) => input.replaceAll(":)", ":(");
//console.log(replaceSmiley(":) :) :) All Smiles Here :)"))

const checkPronic = (num) => {
  let pronic = "Non Pronic";
  for (let i = 0; i < num; i++) {
    if (num == i * (i + 1)) pronic = "Pronic";
  }
  return pronic;
};
//console.log(checkPronic(12));

const hideCreditCard = (cardNumber) => {
  let result = "";
  for (let i = 0; i < 11; i++) {
    result += cardNumber[i].replaceAll(cardNumber[i], "*");
  }
  return result + cardNumber.slice(11);
};
//console.log(hideCreditCard("123456789123658"));

const maxWordsCanType = (str, brokenLetter) => {
  const arr = str.split(" ");
  let index = 0;
  console.log(arr);
  for (let i = 0; i < arr.length; i++) {
    if (
      arr[i].includes(brokenLetter.toUpperCase()) ||
      arr[i].includes(brokenLetter.toLowerCase())
    )
      index += 0;
    else index += 1;
  }
  return index;
};
//console.log(maxWordsCanType("Coding in Java is Good","g"))

const findFirstAndLast = (arr, num) => {
  let firstIndex = -1;
  let lastIndex = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == num) {
      if (firstIndex == -1) firstIndex = i;
      lastIndex = i;
    }
  }
  return [firstIndex, lastIndex];
};
//console.log(findFirstAndLast([5, 13, 14, 13, 14, 15], 13));

const findMiniPeaks = (arr) => {
  const peak = [];
  for (let i = 1; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1] && arr[i] > arr[i - 1]) peak.push(arr[i]);
  }
  if (arr[0] > arr[1]) peak.push(arr[0]);
  if (arr[arr.length - 1] > arr[arr.length - 2]) peak.push(arr[arr.length - 1]);
  return peak;
};
//console.log(findMiniPeaks([40, 50, 60, 40, 80]))

const convertToMorse = (str) => {
  const morseCode = {
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    V: "...-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--..",
  };
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result = result + morseCode[str[i]] + " ";
  }
  return result;
};
//console.log(convertToMorse("HELLO"))

const isSpOnGeCaSe = (str) => {
  for (let i = 0; i < str.length; i += 2) {
    if (
      !(
        str[i] >= "A" &&
        str[i] <= "Z" &&
        str[i + 1] >= "a" &&
        str[i + 1] <= "z"
      )
    )
      return "false";
  }
  return "true";
};
//console.log(isSpOnGeCaSe("pOnGeCaSe"));

const findMax = (num) => {
  let max = 0;
  let temp = num;
  let i = 0;
  while (temp > 0) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    if (digit > max) {
      max = digit;
    }
    i++;
  }
  return max;
};
const findLargest = (num) => {
  let temp = num;
  let i = 0;
  let max = findMax(num);
  let neuNum = 0;
  while (temp > 0) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    if (digit != max) {
      neuNum += digit * 10 ** i;
      i++;
    }
  }
  return neuNum + max * 10 ** i;
};
//console.log(findLargest(39785));

const findLargestPrimeNumber = (arr) => {
    let primeNumbers = 1;
    let maxPrime = 0;
    for(let i = 0; i < arr.length; i+=2){
        if(!(arr[i] % i === 0)) primeNumbers = arr[i];
        if(primeNumbers > maxPrime) maxPrime = primeNumbers;
    }
    return maxPrime;
}
//console.log(findLargestPrimeNumber([1, 5, -7, 12, 7]))

function isPrime(num){
    for(let i = 2; i < num; i++){
        if(num % i === 0){
            return false;
        }
    }
    return true;
}
console.log(isPrime(8))

function isPilindrom(num){
    // I tried another way using Array
    let temp = num;
    let result = 0;
    // let result = [];
    while(temp > 0){
       // console.log("temp " + temp);
        let digit = temp % 10; 
        temp = (temp - digit) / 10;
        result = (result * 10) + digit;
        //result.push(digit);
        //console.log("digit " + digit);
        //console.log("result " + result);
        //console.log("result " + result.join(''));  
    }
    if(result == num)
        return true;
    return false;
    
}
console.log(isPilindrom(13231));

function reverseNum(num){
    let temp = num;
    let result = 0;
    while(temp > 0){
        let digit = temp % 10; 
        temp = (temp - digit) / 10;
        result = (result * 10) + digit; 
    }
    return result
}
console.log(reverseNum(54321));

function addNumbers(num){
  //  return (num * (num + 1)) / 2;
  let temp =0;
    for(let i = 0; i<= num; i++){
        temp += i;
    }
    return temp;
}
console.log(addNumbers(5));

function addSquares(num){
  let temp =0;
    for(let i = 0; i<= num; i++){
        temp += i*i;
    }
    return temp;
}
console.log(addSquares(6));

function countDigits(num){
    let temp = num;
    let i = 0;
    while(temp > 0){
        let digit = temp % 10; 
        temp = (temp - digit) / 10;
        i++;
    }
    return i;
}
console.log(countDigits(156985478));

function squaredToRoot(num){
    let temp = num; //175 
    let result = 0;
    while(temp > 0){
        let digit = temp % 10; 
        temp = (temp - digit) / 10; 
        result = result + (digit * digit) 
        //console.log("temp " + temp, "digit " + digit, "result " + result);
    }
    if(result == num)
        return true;
    return false;
}
console.log(squaredToRoot(1));