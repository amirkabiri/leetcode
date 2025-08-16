function ListNode(val, next) {
    this.val = (val === undefined ? 0 : val)
    this.next = (next === undefined ? null : next)
}
function arrayToLinkedList(arr){
    const head = new ListNode(arr[0], null);
    let pointer = head;

    for(let i = 1; i < arr.length; i ++){
        pointer.next = new ListNode(arr[i], null);
        pointer = pointer.next;
    }

    return head;
}
function linkedListToArray(head){
    const array = [];

    while(head !== null){
        array.push(head.val);
        head = head.next;
    }

    return array;
}

var addTwoNumbers = function (l1, l2) {
    const process = () => {
        if(l1 === null) l1 = new ListNode(0);
        if(l2 === null) l2 = new ListNode(0);

        let val = l1.val + l2.val + carry;
        carry = Math.floor(val / 10);
        val = val % 10;

        l1 = l1.next;
        l2 = l2.next;

        return new ListNode(val, null);
    };

    let carry = 0;
    const head = process(l1, l2);
    let pointer = head;

    while (l1 !== null || l2 !== null) {
        pointer.next = process(l1, l2);
        pointer = pointer.next;
    }

    if(carry !== 0){
        pointer.next = new ListNode(carry);
    }

    return head;
};

console.clear();
console.log(linkedListToArray(addTwoNumbers(
    arrayToLinkedList([9,9,9,9,9,9,9]),
    arrayToLinkedList([9,9,9,9])
)));
