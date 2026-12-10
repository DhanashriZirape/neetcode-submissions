class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        //["Hello","World"], ["Hello#","World"], [""], [" "]
        let res=[];
        for(let i of strs){
            res.push(`${i.length}#${i}`)
        }
        return res.join("")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    //5#Hello5#World
    decode(str: string): string[] {
        let i=0;
        const res=[];
       while(i<str.length){
         const seperatorIndex=str.indexOf("#",i); //1
        
         const recordedLen = parseInt(str.substring(i,seperatorIndex),10); 
         const wordStart=seperatorIndex+1;
         const wordEnd=wordStart+recordedLen;
         
         let word = str.substring(wordStart,wordEnd)
        
        res.push(word);
        i=wordEnd
        
       }
    return res;
    }
}
