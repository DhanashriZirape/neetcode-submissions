class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const charMap = {};
        if(s.length !== t.length)
         return false;
        for(let char of s){
            //add in charMap
            charMap[char] = charMap[char] ? charMap[char] +1 : 1;
        }
        for(let char of t){
           if(!charMap[char])
            return false;
            charMap[char] = charMap[char] - 1;
            if(charMap[char] === 0)
              delete charMap[char]
        }

       if(Object.keys(charMap).length>0)
         return false;

        return true;

    }
}
