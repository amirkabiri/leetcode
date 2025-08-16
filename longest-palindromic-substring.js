var longestPalindrome = function(s) {
    const length = s.length;
    let max = -1;
    let a = [];

    for(let i = 0; i < length; i ++){
        for(let j = i; j < length; j ++){
            // console.log(`i = ${ i }   ,   j = ${j}`)

            let flag = true;
            let b = i, c = j;
            while(b <= c){
                if(s[b] !== s[c]) {
                    flag = false;
                    break;
                }
                b ++;
                c --;
            }
            if(!flag) continue;


            const substringLen = j + 1 - i;
            if(substringLen > max){
                max = substringLen;
                a = [i, j + 1]
                // console.log('kir', a, substringLen)
            }

        }
    }

    return s.slice(...a);
};