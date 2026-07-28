class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numberMap = {};
        for (let i = 0; i < nums.length; i++) {
            const numInArray = nums[i];

          numberMap[numInArray] = numberMap[numInArray] ? ++numberMap[numInArray] : 1;
            if (numberMap[numInArray] > 1) {
                return true;
            }
        }
        return false;
    }
}
