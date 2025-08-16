import { arrayToLinkedList, linkedListToArray } from "./utils.js";

var deleteDuplicates = function(head) {
    let cur = head, prev = null;

    while(cur?.next){
        if(cur.val === cur.next.val){
            const val = cur.val;
            while(cur?.val === val){
                cur = cur.next
            }

            if(prev){
                prev.next = cur;
            }else{
                head = cur
            }
        }else {
            prev = cur;
            cur = cur.next;
        }
    }

    return head;
};

console.clear();
console.log(linkedListToArray(
    deleteDuplicates(arrayToLinkedList([1,2,3,3,4,4,5]))
)) // [1,2,5]
console.log(linkedListToArray(
    deleteDuplicates(arrayToLinkedList([1,1,1,2,3]))
)) // [2,3]