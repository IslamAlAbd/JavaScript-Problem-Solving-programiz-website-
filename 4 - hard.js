const checkDisarium = (num) => {
  i = countDigits(num);
  let temp = num;
  let result = 0;
  while (i > 0) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    result = result + digit ** i;
    i--;
  }
  if (result == num) return "Disarium";
  else return "Not Disarium";
};
const countDigits = (num) => {
  let temp = num;
  let i = 0;
  while (temp > 0) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    i++;
  }
  return i;
};
//console.log(checkDisarium(89));

const moveZerosToEnd = (arr) => {
  //[10, 5, 20, 0, 12, 0, 0 ]
  let nonZero = [];
  let zeros = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != 0) nonZero.push(arr[i]);
    else zeros.push(arr[i]);
  }
  return nonZero.concat(zeros);
};
//console.log(moveZerosToEnd([0, 1, 0, 3, 12 ]));

const findLongestAscendingSequence = (arr) => {
  let ascendingSwquence = 1;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] > arr[i]) ascendingSwquence++;
    else if (!(arr[i + 1] > arr[i])) ascendingSwquence = 1;
  }
  return ascendingSwquence;
};
//console.log(findLongestAscendingSequence([1, 3, 2, 4, 6]));

const checkPasswordStrength = (password) => {
  let upper = false;
  let lower = false;
  let digit = false;
  let regx = "!@$#%^&*+:_?.";
  let specialChar = false;
  if (password.length >= 8) {
    for (let i = 0; i < password.length; i++) {
      if (/\d/.test(password[i])) digit = true;
      if (/[A-Z]/.test(password[i])) upper = true;
      if (/[a-z]/.test(password[i])) lower = true;
      if (regx.includes(password[i])) specialChar = true;
    }
    if (upper && lower && digit && specialChar) return "Strong";
    if ((upper || lower) && digit) return "Medium";
    else return "Weak";
  }
  if (password.length >= 6) {
    for (let i = 0; i < password.length; i++) {
      if (/\d/.test(password[i])) digit = true;
      if (/[A-Z]/.test(password[i])) upper = true;
      if (/[a-z]/.test(password[i])) lower = true;
    }
    if ((upper || lower) && digit) return "Medium";
    return "Weak";
  } else return "Weak";
};
//console.log(checkPasswordStrength("Char@1558/ll"));

// const blackjackWinner = (player1, player2) => {
//   let sumPlayerOne = player1[0] + player1[1];
//   let sumPlayerTwo = player2[0] + player2[1];

//   if (sumPlayerOne > 21 && sumPlayerTwo > 21) return "Draw";
//   if (sumPlayerOne > 21) return "Player2";
//   if (sumPlayerTwo > 21) return "Player1";
//   if (sumPlayerOne === sumPlayerTwo) return "Draw";
//   if (21 - sumPlayerOne < 21 - sumPlayerTwo) return "Player1";
//   else return "Player2";
// };
//console.log(blackjackWinner([1, 7], [8, 7]));
const blackjackWinnerClean = (player1, player2) => {
  const sum1 = player1.reduce((a, b) => a + b, 0);
  const sum2 = player2.reduce((a, b) => a + b, 0);

  const score1 = sum1 > 21 ? -1 : sum1;
  const score2 = sum2 > 21 ? -1 : sum2;

  if (score1 === score2) return "Draw";
  return score1 > score2 ? "Player1" : "Player2";
};

const countSmaller = (nums) => {
  return nums.map((num, i) => nums.slice(i + 1).filter((n) => n < num).length);
};
// console.log(countSmaller([5,2,6,1]));
const findMinX = (nums, rems) => {
  let x = 1;
  while (true) {
    if (rems.every((div, i) => x % div === nums[i])) {
      return x;
    }
    x++;
  }
};

const areEqual = (obj1, obj2) => {

 if (Array.isArray(obj1) && Array.isArray(obj2)) {
    if (obj1.length !== obj2.length) return false;
    return obj1.every((val, i) => val === obj2[i]);
  }

  // for numbers and strings
  return obj1 === obj2;
};

