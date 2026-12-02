class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let maxNumber = 0, currentMaxNumber=0;
        for(let num of nums){
            if(num === 1){
                currentMaxNumber++;
            }
            if(num === 0){
                maxNumber = Math.max(maxNumber, currentMaxNumber);
                currentMaxNumber = 0;
            }
        }
        return Math.max(maxNumber, currentMaxNumber);

    }
}
