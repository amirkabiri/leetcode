function validPalindrome(string, s = 0, e = string.length - 1, bad = 0){
    while(s < e){
        if(string[s] === string[e]) {
            s ++;
            e --;
            continue;
        }

        if(bad > 1) return false;

        return validPalindrome(string, s + 1, e, bad + 1) || validPalindrome(string, s, e - 1, bad + 1);
    }

    return true;
}

// function removeCharacter(string, i){
//     return string.slice(0, i) + string.slice(i + 1);
// }
// function validPalindrome(string){
//     let s = 0, e = string.length - 1;
//
//     while(s < e){
//         if(string[s] === string[e]) {
//             s ++;
//             e --;
//             continue;
//         }
//
//         return isPalindrome(removeCharacter(string, s)) || isPalindrome(removeCharacter(string, e));
//     }
//
//     // already palindrome without removing anything
//     return true;
// }
// function isPalindrome(string){
//     let s = 0, e = string.length - 1;
//
//     while(s < e){
//         if(string[s] !== string[e])
//             return false;
//
//         s ++;
//         e --;
//     }
//
//     return true;
// }
