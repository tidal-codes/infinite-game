var count = 0;
var firstLatter = "kamel";
var secondLetter = "omma";
var words = getUniqueWords(firstLatter.split(""));
console.log(words);
function getUniqueWords(array) {
    var wordsMap = new Map();
    array.forEach(function (word) {
        if (!wordsMap.has(word)) {
            wordsMap.set(word, word);
        }
    });
    return Array.from(wordsMap.values());
}
