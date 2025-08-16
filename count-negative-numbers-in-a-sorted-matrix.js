// const countNegatives = function(grid) {
//     let rb = -1, cb = -1;
//     let count = 0;
//
//
//     for(let r = grid.length - 1; r > rb; r --){
//         for(let c = grid[0].length - 1; c > cb; c --){
//             if(grid[r][c] < 0) {
//                 count ++
//             }else{
//                 cb = c;
//             }
//         }
//     }
//
//     return count
// };
//
// const grid = [
//     [4,3,2,-1],
//     [3,2,1,-1],
//     [1,1,-1,-2],
//     [-1,-1,-2,-3]
// ];
// console.log(countNegatives(grid))


function countNegatives(grid) {
    let count = 0, c = grid[0].length - 1;

    for (let r = 0; r < grid.length; r++) {
        for (; grid[r][c] < 0; c--) {
            count += grid.length - r;
        }
    }

    return count;
};

console.log(countNegatives([
    [4, 3, 2, -1],
    [3, 2, 1, -1],
    [1, 1, -1, -2],
    [-1, -1, -2, -3]
]), 8)
console.log(countNegatives([
    [3, 2],
    [1, 0]
]), 0)
console.log(countNegatives([
    [5, 1, 0],
    [-5, -5, -5]
]), 3)
console.log(countNegatives([
    [4, 3, 2, -1],
    [3, 2, 1, -1],
    [1, 1, -1, -2],
    [-1, -1, -2, -3]
]), 8)