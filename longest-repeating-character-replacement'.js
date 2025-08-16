/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// var characterReplacement = function(s, k) {
//     let size = 0;
//     let l, r = 0, errors = 0;
//
//     while(r < s.length){
//         if(s[r] === s[l]){
//             r ++;
//             continue
//         }
//
//         if (errors >= k){
//
//             continue;
//         }
//
//         errors ++;
//         r ++;
//     }
//
//     return size;
// };

var characterReplacement = function(s, k) {
    let size = 0;

    for(let i = 0; i < s.length; i ++){
        let j = i, errors = 0;
        while(j < s.length){
            if(s[i] !== s[j]){
                errors ++;

                if(errors > k){
                    break;
                }
            }

            j ++;
        }

        size = Math.max(size, j - i);
    }

    return size;
}

console.clear();
console.log(characterReplacement("ABBB", 2)); // 4
console.log(characterReplacement("ABAB", 2)); // 4
console.log(characterReplacement("AABABBA", 1)); // 4