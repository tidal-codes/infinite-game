let count = 0;
const firstLatter = "kammel";
const secondLetter = "omma";


const words = getUniqueWords(firstLatter.split(""))

console.log(words)

function getUniqueWords(array: Array<string>) {
    const wordsMap = new Map();
    array.forEach(word => {
        if (!wordsMap.has(word)) {
            wordsMap.set(word, word);
        }
    })
    return Array.from(wordsMap.values());
}