class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const result=[];
        if(k===0)
         return result;
        const numMap = {};
        for(let i of nums){
            numMap[i] = numMap[i] ? numMap[i]+1: 1;
        }
        const entries: [string,number][] = Object.entries(numMap);
       return entries.sort((a,b)=>b[1]-a[1]).slice(0,k).map(item => parseInt(item[0]));
    }
}
/**
 * keep changing highestFreq. 
 * {
 * 1 : 1
 * 2: 1+1
 * 3: 1+1+1}
 * find maximum values from object and return keys
 */