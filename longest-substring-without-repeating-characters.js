// /**
//  * @param {string} s
//  * @return {number}
//  */
// var lengthOfLongestSubstring = function(s) {
//     let table = {};
//     let size = 0;
//     let maxSize = 0;
//     let i = 0
//
//     while(i < s.length){
//         const chr = s[i];
//
//         if(table[chr] === undefined){
//             table[chr] = i;
//             size ++;
//             i++;
//         }else{
//             i = table[chr] + 1;
//             table = {};
//             maxSize = Math.max(maxSize, size);
//             size = 0;
//         }
//     }
//
//     return Math.max(maxSize, size);
// };


/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let l = 0, table = {}, size = +!!s.length;

    for(let r = 0; r < s.length; r ++){
        while(table[s[r]]){
            delete table[s[l]];
            l ++;
        }

        table[s[r]] = true;
        size = Math.max(r - l + 1, size);
    }

    return size;
};

console.clear();
console.log(lengthOfLongestSubstring("abcabcbb")) // 3
console.log(lengthOfLongestSubstring("bbbbb")) // 1
console.log(lengthOfLongestSubstring("pwwkew")) // 3
console.log(lengthOfLongestSubstring("aab")) // 2
console.log(lengthOfLongestSubstring("dvdf")) // 3