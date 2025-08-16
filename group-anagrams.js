/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    const resTable = {};
    const A_ASCII_CODE = 'a'.charCodeAt(0);

    for(const str of strs){
        const countList = Array.from({ length: 26 }, () => 0);

        for(const chr of str){
            const index = chr.charCodeAt(0) - A_ASCII_CODE;
            countList[index] += 1;
        }

        const countString = countList.reduce((res, count, index) => {
            return res + String.fromCharCode(A_ASCII_CODE + index) + count;
        }, "");

        if(resTable[countString] === undefined){
            resTable[countString] = [];
        }
        resTable[countString].push(str);
    }

    return Object.values(resTable)
};

console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]))
console.log(groupAnagrams([""]))
console.log(groupAnagrams(["a"]))