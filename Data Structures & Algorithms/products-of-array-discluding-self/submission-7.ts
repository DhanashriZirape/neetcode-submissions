class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    //[0,8,0] - [0,0,0] [0,1]: [1,0] [0,0,3,4]
    //[1,2,3,4] - [24,12,8,6]
    productExceptSelf(nums: number[]): number[] {
        let result=Array(nums.length), prod=1, zeroCount=0;
        for(let item of nums){
            if(item===0)
              zeroCount++;
            else
              prod*=item;
        }

        if(zeroCount>1)
         return Array(nums.length).fill(0);
        for(let i=0; i<nums.length; i++){
            if(zeroCount>0)
               result[i] = nums[i] ===0 ? prod: 0;
            else
               result[i] = prod/nums[i];
        }
        

        return result;

    }
}
