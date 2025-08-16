export function logger(func, name){
    return (...args) => {
        name = func.name || name;

        if(typeof name !== "string" || !name.length) throw new Error('dont use anonymous functions');

        const output = func(...args);
        console.log(name, args, output)
        return output;
    }
}


class TreeNode {
    constructor(val, left, right) {
        this.val = (val === undefined ? 0 : val)
        this.left = (left === undefined ? null : left)
        this.right = (right === undefined ? null : right)
    }
}
function createBinaryTreeFromList(list, i = 0){
    if(!list[i] && list[i] !== 0) return null;

    return new TreeNode(
        list[i],
        createBinaryTreeFromList(list, 2 * i + 1),
        createBinaryTreeFromList(list, 2 * (i + 1)),
    );
}
const root = createBinaryTreeFromList([1,2,3,null,5,null,4]);



// console.log(JSON.stringify())


// let COUNT = 4;
// function print2DUtil(root,space)
// {
//     // Base case
//     if (root == null)
//         return;
//
//     // Increase distance between levels
//     space += COUNT;
//
//     // Process right child first
//     print2DUtil(root.right, space);
//
//     // Print current node after space
//     // count
//     process.stdout.write("\n");
//     for (let i = COUNT; i < space; i++)
//         process.stdout.write("  ");
//     process.stdout.write(root.val + "\n");
//
//     // Process left child
//     print2DUtil(root.left, space);
// }
//
//
//


export function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}
export function arrayToLinkedList(arr){
    const head = new ListNode(arr[0], null);
    let pointer = head;

    for(let i = 1; i < arr.length; i ++){
        pointer.next = new ListNode(arr[i], null);
        pointer = pointer.next;
    }

    return head;
}
export function linkedListToArray(head){
    const array = [];

    while(head){
        array.push(head.val);
        head = head.next;
    }

    return array;
}
