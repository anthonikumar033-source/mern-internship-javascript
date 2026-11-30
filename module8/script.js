// Task 1: Reverse a string and check whether it is a palindrome
function checkPalindrome(word) {
  const normalized = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = [...normalized].reverse().join("");
  return { original: word, reversed, isPalindrome: normalized === reversed };
}
console.log("Palindrome Check:", checkPalindrome("Level"));
console.log("Palindrome Check:", checkPalindrome("Coding"));

// Task 2: Count the vowels in a sentence
function countVowels(sentence) {
  const matches = sentence.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}
console.log("Vowel Count:", countVowels("Full Stack Web Development in Chennai"));

// Task 3: Calculate a person's age from a date of birth
function calculateAge(dobString) {
  const dob = new Date(dobString);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}
console.log("Age for 2007-05-14:", calculateAge("2007-05-14"));