/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    const countList = Array.from({ length: nums.length + 1 }, () => ({}));
    const countMap = {};

    for(const num of nums){
        if(countMap[num] === undefined) countMap[num] = 0;

        delete countList[countMap[num]][num];

        countMap[num] ++;

        countList[countMap[num]][num] = true;
    }

    const topK = [];
    for(let i = nums.length; i >= 0; i --){
        for(const num of Object.keys(countList[i])){
            topK.push(+num);
            if(topK.length >= k) return topK;
        }
    }
};


console.log(topKFrequent([1,1,1,2,2,3], 2)); // [1, 2]
console.log(topKFrequent([1], 1)); // [1]