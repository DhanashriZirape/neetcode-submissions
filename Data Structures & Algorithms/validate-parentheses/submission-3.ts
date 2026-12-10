class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const bracketHolder=[];
        const matchingPair = {
            ")": "(",
            "}": "{",
            "]": "["
        }
      
        for(let item of s){
             
            if(item === "(" || item ==="{" || item ==="["){
                bracketHolder.push(item)
            }else if(item === ")" ||item ===  "}" ||item ===  "]"){
                if(bracketHolder[bracketHolder.length-1] === matchingPair[item])
                bracketHolder.pop();
                else{
                    return false
                }
            }
        }
        return bracketHolder.length===0;
       
        
        
    }
}
//([]
/**
 * Approach
 * parse character --> push it in array if opening bracket. if closing bracket found then pop array. if array is empty then true. else false
 */