class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const n = nums.length;
        let result = new Array(n*2)
        for(let i=0; i<n; i++){
            result[i] = result[i+n] = nums[i];
        }
        return result;
    }
}
