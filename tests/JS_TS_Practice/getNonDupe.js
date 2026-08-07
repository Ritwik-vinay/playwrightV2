let s = "racecar";

// Count occurrences
const counts = new Map();
for (const ch of s) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
}

// Find first non-repeating character
let firstNonRepeating = null;
for (const ch of s) {
    if (counts.get(ch) === 1) {
        firstNonRepeating = ch;
        break;
    }
}

if (firstNonRepeating !== null) console.log(firstNonRepeating);
else console.log('No non-repeating character');