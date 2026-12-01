class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    checkIfAlphaNum(char: string | number): boolean{
        return ( char >= 'a' && char <= 'z') || ( char >= 'A' && char <= 'Z') || ( char >= '0' && char <= '9')
    }
    isPalindrome(s: string): boolean {
        let i=0,j=s.length-1;
        while(i<j){
            while(i<j && !this.checkIfAlphaNum(s[i]))
              i++;
            while(j>i && !this.checkIfAlphaNum(s[j])){
             j--;
             continue;
            }
            
            if(s[i].toLowerCase() !== s[j].toLowerCase())
             return false;
            
            i++, j--;
        }
        return true;
    }
}
