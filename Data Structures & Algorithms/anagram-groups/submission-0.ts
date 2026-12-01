class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    //["act","pots","tops","cat","stop","hat"]

    sortCharacters(input:string):string{
        return input.split("").sort().join("");
    }
    groupAnagrams(strs: string[]): string[][] {
        
        const sortedHash={};
     for(let item of strs){
        const sortedString=this.sortCharacters(item); //act
        if(!sortedHash[sortedString]){
            sortedHash[sortedString] = []
        }
       sortedHash[sortedString].push(item);
     }
    
     return Object.values(sortedHash);
    }
   
}
/* [a:1,b:0,c:1,]
filter entries with values only. store it as key in map and value will be [act]

*/