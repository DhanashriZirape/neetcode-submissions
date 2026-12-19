class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if(!nums.length)
         return 0;
        const sortedSet = new Set(nums.sort((a,b)=>a-b))
        let longest=1, current=1;
        for(let num of sortedSet){
            if(sortedSet.has(num+1)){
                current++;
            }else{
                longest = Math.max(longest,current);
                current = 1;
               
            }
        }
                
        return longest
    }
}
/**
 * Approach
 * sort -> check numbers have difference of 1
 * hash set --> check num + len ? yes then len ++ : no
 */
