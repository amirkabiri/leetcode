import { ListNode, arrayToLinkedList, linkedListToArray } from './utils.js';

/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
var removeNthFromEnd = function (head, n) {
    let pointer = head;
    const table = [null];

    while(pointer){
        table.push(pointer);
        pointer = pointer.next;
    }

    const removeIndex = table.length - n;
    const parent = table[removeIndex - 1];
    if(!parent){
        return table[2];
    }
    parent.next = parent.next.next || null;

    return table[1];
};

console.clear();
console.log(linkedListToArray(removeNthFromEnd(
    arrayToLinkedList([1]),
    1
)))

console.log(arrayToLinkedList([1, 2]))