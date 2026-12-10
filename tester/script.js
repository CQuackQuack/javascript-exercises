function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

console.log(capitalize("heLLo"));

function lastLetter(string) {
    return string.at(-1);
}

console.log(lastLetter("abcd"));