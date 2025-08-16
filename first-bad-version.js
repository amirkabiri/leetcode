function isBadVersion(n){
    return n >= 1;
}

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    return (n) => {
        let firstBadVersion = n;
        let lastGoodVersion = 1;
        let l = 1, r = n;

        while(lastGoodVersion + 1 < firstBadVersion){
            const mid = Math.floor((l + r) / 2);

            if(isBadVersion(mid)){
                firstBadVersion = mid;
                r = mid;
            }else{
                lastGoodVersion = mid;
                l = mid;
            }
        }

        return firstBadVersion;
    }
};

console.clear();
console.log(solution(isBadVersion)(2))