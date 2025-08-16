const LA = 97;
const LZ = 122;
const UA = 65;
const UZ = 90;
const A0 = 48;
const A9 = 57;

const isValid = (char) => {
    const ascii = char.charCodeAt(0);

    return ascii >= UA && ascii <= UZ ||
        ascii >= LA && ascii <= LZ ||
        ascii >= A0 && ascii <= A9;
};
const isPalindrome = function(string) {
    let s = 0, e = string.length - 1;

    while(s < e){
        if(!isValid(string[s])){
            s ++;
            continue;
        }
        if(!isValid(string[e])){
            e --;
            continue;
        }

        if(string[s].toLowerCase() !== string[e].toLowerCase()){
            return false;
        }

        s ++;
        e --;
    }

    return true;
};


console.log(isPalindrome(" "));