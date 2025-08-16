function charsTable(a){
    const table = {};

    for(let i = 0; i < a.length; i ++){
        const chr = a[i];
        if(table[chr] === undefined) table[chr] = 0;

        table[chr] ++;
    }

    return table;
}
var isAnagram = function(s, t) {
    const st = charsTable(s);
    const tt = charsTable(t);

    for(let k1 in st){

        if(k1 in tt && tt[k1] === st[k1]){
            delete tt[k1];
            delete st[k1];
        }
    }

    return Object.keys(tt).length === 0 && Object.keys(st).length === 0;
};

console.clear();
console.log(isAnagram("anagram","nagara"))