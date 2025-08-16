import {arrayToLinkedList, linkedListToArray} from './utils'
console.clear();

var removeElements = function (head, val) {
  let c = head,
    p = null;

  while (c) {
    if (c.val !== val) {
      p = c;
      c = c.next;
      continue;
    }

    if (c === head) {
      head = head.next;
      p = null;
      c = head;
    } else {
      p.next = c.next;
      c = c.next;
    }
  }

  return head;
};

console.log(linkedListToArray(removeElements(arrayToLinkedList([1, 2, 2, 1]), 2)));
