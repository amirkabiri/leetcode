import { createBinaryTreeFromList } from "./utils.js";

const rightSideView = function(root) {
    const queue = [root, 'next'];
    const view = [];
    let i = 0;

    while(!(queue.length === 1 && queue[0] === 'next')){
        const node = queue.shift();

        if(node === 'next'){
            i ++;
            queue.push('next');
            continue;
        }

        if(node === null) continue;
        view[i] = node.val;

        node.left !== null && queue.push(node.left);
        node.right !== null && queue.push(node.right);
    }

    return view
};


const root = createBinaryTreeFromList([6,1,null,null,3,2,5,null,null,4]);
console.log(rightSideView(root));