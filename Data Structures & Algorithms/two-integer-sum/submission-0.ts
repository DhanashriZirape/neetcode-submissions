class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        //store in object
        const numMap={};
        for(let i=0; i<nums.length;i++){ //0
        const currentNum = nums[i];
        if(numMap[currentNum]!==undefined)
          return[numMap[currentNum], i];
        const key =  target - currentNum;
           numMap[key] = i;
        }
        return []
    }
}
//const map = {4: 0, }
//{required: existing number index}