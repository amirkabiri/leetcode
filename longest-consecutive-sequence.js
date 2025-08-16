/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    const table = {};
    for(const num of nums){
        table[num] = true;
    }

    let maxLength = 0;
    for(const num of nums){
        if(table[num - 1]){
            continue;
        }

        let length = 1;
        for(let i = num + 1; ; i++){
            if(!table[i]){
                break;
            }

            length ++;
        }

        maxLength = Math.max(length, maxLength);
    }

    return maxLength;
};

console.log(longestConsecutive([100,4,200,1,3,2]))