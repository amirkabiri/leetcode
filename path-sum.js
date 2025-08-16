import { createBinaryTreeFromList } from './utils.js';

const hasPathSum = function(root, targetSum, sum = 0) {
    if(root === null) return false;

    sum += root.val;

    // if isLeaf
    if(root.left === null && root.right === null) return sum === targetSum;

    return hasPathSum(root.left, targetSum, sum) || hasPathSum(root.right, targetSum, sum)
};

// const hasPathSum = function(root, targetSum) {
//     const stack = [];
//     if(root !== null) stack.push([root, 0]);
//
//     while(stack.length){
//         const [node, sum] = stack.pop();
//
//         if(node.right === null && node.left === null){
//             if(node.val + sum === targetSum) return true;
//         }else{
//             node.right !== null && stack.push([node.right, sum + node.val]);
//             node.left !== null && stack.push([node.left, sum + node.val]);
//         }
//     }
//
//     return false;
// };

// const root = createBinaryTreeFromList([5,4,8,11,null,13,4,7,2,null,null,null,1]);
// const targetSum = 22;
// console.log('ANSWER => ', hasPathSum(root, targetSum));