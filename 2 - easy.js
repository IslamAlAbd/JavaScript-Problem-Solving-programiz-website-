const convertToTitleCase = (str) => {
  let arr = str.split(" ");
  let strCap = [];
  for (let i = 0; i < arr.length; i++) {
    strCap.push(arr[i].charAt(0).toUpperCase() + arr[i].slice(1));
  }
  return strCap.join(" ");
};
//console.log(convertToTitleCase("hello world"));

const addListEnds = (arr) => arr[0] + arr[arr.length - 1];
//console.log(addListEnds([8,2,3,5,6]));

const dashingNumbers = (num) => {
  str = num.toString();
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[str.length - 1]) return result + str[i];
    result = result + str[i] + "-";
  }
  return result;
};
//console.log(dashingNumbers(1235))

const addEvenNumbers = (n) => {
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    if (i % 2 == 0) {
      sum += i;
    }
  }
  return sum;
};
//console.log(addEvenNumbers(10));

const calculateAverage = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
};
//console.log(calculateAverage([4, 6, 8, 10]))

const checkSpaceInString = (str) => {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") return "Space";
  }
  return "No Space";
};
//console.log(checkSpaceInString("hello world"));

const countParameters = (...args) => args.length;
//console.log(countParameters("j", "k"))

const scrabblePoints = (word) => {
  const points = {
    a: 1,
    b: 3,
    c: 3,
    d: 2,
    e: 1,
    f: 4,
    g: 2,
    h: 4,
    i: 1,
    j: 8,
    k: 5,
    l: 1,
    m: 3,
    n: 1,
    o: 1,
    p: 3,
    q: 10,
    r: 1,
    s: 1,
    t: 1,
    u: 1,
    v: 4,
    w: 4,
    x: 8,
    y: 4,
    z: 10,
  };

  let score = 0;
  for (let i = 0; i < word.length; i++) {
    score += points[word[i]];
  }
  return score;
};
//console.log(scrabblePoints("word"));

const calculateSumOfDigits = (num) => {
  let temp = num;
  let sum = 0;
  for (let i = 0; i < num; i++) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    sum += digit;
  }
  return sum;
};
//console.log(calculateSumOfDigits(5687))

const checkVehicleType = (wheels) => {
  if (wheels === 2) return "Two-Wheeler";
  if (wheels === 4) return "Four-Wheeler";
  else return "Invalid";
};
//console.log(checkVehicleType(4))

const convertToSnakeCase = (str) => {
  for (let i = 0; i < str.length; i++) {
    str = str.replaceAll(" ", "_");
  }
  return str.toLowerCase();
};
//console.log(convertToSnakeCase("Learn WITH Programiz"))

const findLarger = (num1, num2) => (num1 > num2 ? num1 : num2);
//console.log(findLarger(4,7))

const checkVowelStart = (word) => {
  if (
    /[a - o - u - i - e]/.test(word[0]) ||
    /[A - O - U - I - E]/.test(word[0])
  )
    return "VStart";
  else return "Start";
};
//console.log(checkVowelStart("apple")) 11

const isArraySorted = (arr) => {
  let sorted = "Sorted";
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) sorted = "Not Sorted";
  }
  return sorted;
};
//console.log(isArraySorted([10, 20, 60, 50, 40]));

const findElementIndex = (arr, element) => {
  let index = -1;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == element) index = i;
  }
  return index;
};
//console.log(findElementIndex([2, 4, 6, 8, 10], 1));

const calculateFactorial = (num) => {
  if (num <= 0) return 0;
  if (num === 1) return 1;
  else return num * calculateFactorial(num - 1);
};
// console.log(calculateFactorial(5))

const calculateHypotenuse = (a, b) => Math.sqrt(a ** 2 + b ** 2);
// console.log(calculateHypotenuse(3,4))

const checkInRange = (num, lowerLimit, upperLimit) =>
  num >= lowerLimit && num <= upperLimit ? "Yes" : "No";
//console.log(checkInRange(7,5,10))

const checkIfEmpty = (str) => (str.length > 0 ? "Not Empty" : "Empty");
//console.log(checkIfEmpty(""));

const checkIdenticalSublists = (list1, list2) => {
  let identical = "Identical";
  if (list1.length === list2.length) {
    for (let i = 0; i < list1.length; i++) {
      console.log(identical);
      if (list1[i] != list2[i]) identical = "Not Identical";
    }
  } else identical = "Not Identical";
  return identical;
};
//console.log(checkIdenticalSublists([1, 2, 5, 3], [1, 2, 3]));

const calculateMean = (num) => {
  let temp = num;
  let sum = 0;
  let index = 0;
  while (temp > 0) {
    let digit = temp % 10;
    temp = (temp - digit) / 10;
    sum += digit;
    index++;
    //console.log(index);
  }
  return (sum / index).toFixed(2);
};
//console.log(calculateMean(12348));

const calculateTotalCost = (prices) => {
  let cost = 0;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 100) {
      cost += prices[i] - prices[i] * 0.1;
    } else cost += prices[i];
  }
  return cost;
};
//console.log(calculateTotalCost([120, 50, 600]));

const removeSpecialCharacters = (str) => {
  let string = "";
  for (let i = 0; i < str.length; i++) {
    if (
      (str[i] >= "A" && str[i] <= "Z") ||
      (str[i] >= "a" && str[i] <= "z") ||
      (str[i] >= "0" && str[i] <= "9") ||
      str[i] == " "
    ) {
      string += str[i];
    }
  }
  return string;
};
//console.log(removeSpecialCharacters("He!llo@ Wo#rld$%^&*()"));

const removeVowels = (str) => {
  let string = "";
  for (let i = 0; i < str.length; i++) {
    if (
      !(
        str[i] === "A" ||
        str[i] === "a" ||
        str[i] === "O" ||
        str[i] === "o" ||
        str[i] === "U" ||
        str[i] === "u" ||
        str[i] === "I" ||
        str[i] === "i" ||
        str[i] === "E" ||
        str[i] === "e"
      )
    ) {
      string += str[i];
    }
  }
  return string;
};
//console.log(removeVowels("vowel letter"));

const eliminateOdds = (arr) => {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) result.push(arr[i]);
  }
  return result;
};
//console.log(eliminateOdds([1, 2, 3, 4, 5]));

const longestCommonPrefix = (strs) => {
  let ans = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(ans)) {
      //while false slice the last character of ans
      ans = ans.slice(0, -1);
      console.log(ans);
      console.log("strs[i]:", strs[i]);
    }
  }
  return ans;
};
// console.log(longestCommonPrefix(["flower", "flow", "flight"]));

// console.log("flower".startsWith("flow")); //true

const mergeTwoLists = (list1, list2) => {
  const sortedList = list1.concat(list2);
  return sortedList.sort((a, b) => a - b);
};
console.log(mergeTwoLists([1, 2, 4], [1, 3, 4]));
