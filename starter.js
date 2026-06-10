const alphabet = "abcdefghijklmnopqrstuvwxyz";

function encrypt(message, shiftValue) {
    let encryptedMessage = "";
    let counter = 0;

    // Normalize the Shift
    // Ensures shiftValue wraps around correctly
    shiftValue = ((shiftValue % 26) + 26) % 26;

    // Loop through every character in the message
    for (let i = 0; i < message.length; i++) {
        let char = message[i];

        // Check if the character is a letter ignores spaces and punctuation
        if (char.toLowerCase() !== char.toUpperCase()) {
            
            // Set the base depending on if it's uppercase or lowercase
            let base;
            if (char === char.toLowerCase()) {
                base = "a".charCodeAt(0);
            } else {
                base = "A".charCodeAt(0);
            }

            // Shift Letters
            let shifted = ((char.charCodeAt(0) - base + shiftValue) % 26) + base;
            let newChar = String.fromCharCode(shifted);
            
            encryptedMessage += newChar;
        } else {
            // Leaves non letter characters like spaces and punctuation unchanged
            encryptedMessage += char;
        }

        // Increase counter because we added a character to the encrypted message
        counter++;

        // Add Random Letters
        if (counter === 2) {
            const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
            encryptedMessage += randomLetter;
            
            counter = 0; // Reset the counter
        }
    }

    return encryptedMessage;
}

function decrypt(encryptedMessage, shiftValue) {
    let decryptedMessage = "";
    
    // First filter the message
    // Loop removes every 3rd character
    let filtered = "";
    for (let i = 0; i < encryptedMessage.length; i++) {
        if (i % 3 !== 2) {
            filtered += encryptedMessage[i];
        }
    }

    // Applying the shifting logic in reverse
    // Uses the same normalization formula but makes shiftValue negative
    let reverseShift = -shiftValue;
    reverseShift = ((reverseShift % 26) + 26) % 26;

    // Now loop through the clean, filtered message and shift it backward
    for (let i = 0; i < filtered.length; i++) {
        let char = filtered[i];

        if (char.toLowerCase() !== char.toUpperCase()) {
            let base;
            if (char === char.toLowerCase()) {
                base = "a".charCodeAt(0);
            } else {
                base = "A".charCodeAt(0);
            }

            let shifted = ((char.charCodeAt(0) - base + reverseShift) % 26) + base;
            let newChar = String.fromCharCode(shifted);
            
            decryptedMessage += newChar;
        } else {
            decryptedMessage += char;
        }
    }

    return decryptedMessage;
}

// Testing the Encrypt function
let myEncryptedWord = encrypt("HELLO", 3);
console.log("Encrypted HELLO:", myEncryptedWord); 

// Testing the Decrypt function
console.log("Decrypted back to:", decrypt(myEncryptedWord, 3)); 

// Decrypting secret messsage
const secretCipher = "Iuuuau juxuu cuytudyuwxuj uixuqtuemu euv uHeuckubkui uqdut uHuuckui.u Juxuuhuu, umxuyiufuuh ujxuu umeuhtu 'uQkuhuubyukiu' ujeu juxuu muydutiu. uQdut urou ruuyudwu qurbuu ujeu wuuju jue ujxuyiu cuuiuiquwuu, uoeuk uxquluu suecufbuujuutu juxuu gukuuiju!";

const finalShift = 42;

console.log("\nCaesar's Secret Message is:");
console.log(decrypt(secretCipher, finalShift));

// Output
// Encrypted HELLO: KHeOOuR
// Decrypted back to: HELLO
// Caesar's Secret Message is:
// Seek the midnight shadow of Romulus and Remus. There, whisper the word 'Aurelius' to the winds. And by being able to get to this message, you have completed the quest!