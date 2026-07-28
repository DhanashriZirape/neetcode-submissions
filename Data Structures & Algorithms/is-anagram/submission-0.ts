class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        //if length is different then false
        if(s.length!== t.length){
            return false;
        }
        //character count same then anagram
        const sMap={};
        //store first array char count
        for(let i=0;i<s.length;i++){
            const currentChar=s[i];
            sMap[currentChar] = sMap[currentChar] ? ++sMap[currentChar] : 1;
        }
        //char found then reduce count from map otherwise return false
         for(let i=0;i<t.length;i++){
            const currentChar=t[i];
            //if char found then reduce length
            if(sMap[currentChar]){
                const newCount = --sMap[currentChar];
                if(newCount === 0)
                 delete sMap[currentChar]
                else
                  sMap[currentChar] = newCount;
            }
            else
               return false;
        }
        if(Object.keys(sMap).length > 0)
         return false;
        return true;
    }
   
}

//sMap {a: 1,b:2,c:3} tMap: {c:3,a:1,b:2}
//sMap {a: 1,b:2,c:3} tMap: {a: 1,b:2,c:3}
