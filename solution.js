// Given code
const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";

/** Step 1: Encrypt a single letter */
function encryptLetter(letter, shift) {
  const index = alphabet.indexOf(letter.toLowerCase());
  const newIndex = (index + shift) % alphabet.length;
  return alphabet[newIndex];
}

/** Step 2: Encrypt an entire message */
function encryptMessage(word, shift) {
  let encryptedMessage = "";
  for (let i = 0; i < word.length; i++) {
    encryptedMessage += encryptLetter(word[i], shift);
  }
  return encryptedMessage;
}

/** Step 3: Decrypt a single letter */
function decryptLetter(letter, shift) {
  const index = alphabet.indexOf(letter.toLowerCase());
  const newIndex = (index - shift + alphabet.length) % alphabet.length;
  return alphabet[newIndex];
}

/** Step 4: Decrypt an entire message */
function decryptMessage(word, shift) {
  let decryptedMessage = "";
  for (let i = 0; i < word.length; i++) {
    decryptedMessage += decryptLetter(word[i], shift);
  }
  return decryptedMessage;
}

/** Test the functions */
const encrypted = encryptMessage(friend, shiftValue);
console.log("Encrypted:", encrypted); // Example: "EUXWXV"

const decrypted = decryptMessage(encrypted, shiftValue);
console.log("Decrypted:", decrypted); // Should print: "BRUTUS"

/** Question Answers (as comments) */

// Question 1:
// Yes, Caesar will get "BRUTUS" back. 
// The decryption function is the inverse of the encryption function. 
// When applied sequentially, they cancel each other out, restoring the original message.
