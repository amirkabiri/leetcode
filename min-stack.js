
var MinStack = function() {
    this.data = []
    this.min = Infinity;
};

/**
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function(val) {
    if(val < this.min){
        this.min = val;
    }
    this.data.push([val, this.min]);
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
    this.data.pop()
    this.min = this.getMin();
    if(this.min === undefined){
        this.min = Infinity;
    }
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
    return this.data[this.data.length - 1][0];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
    return this.data[this.data.length - 1]?.[1];
};

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(val)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */