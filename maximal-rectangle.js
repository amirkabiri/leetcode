/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function(matrix, {
    r = 0,
    s = 0,
    e = 0,
    res = 0
} = {}) {
    if(!maximalRectangle.max) maximalRectangle.max = 0;

    while(e < matrix[0].length){
        if(matrix[r][s] === "0"){
            s ++;
            e = s;
        } else if(matrix[r][e] === "1"){
            res += 1;
            e ++;
        } else if(matrix[r][e] === "0"){
            maximalRectangle.max = Math.max(
                maximalRectangle(matrix, { r : r + 1, s, e, res }),
                maximalRectangle.max,
                res
            );
            res = 0;
            s = e;
        }
    }

    return maximalRectangle.max
};

console.clear()
let matrix = [
    ["1","0","1","0","0"],
    ["1","0","1","1","1"],
    ["1","1","1","1","1"],
    ["1","0","0","1","0"]
];
console.log(maximalRectangle(matrix));
