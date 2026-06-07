//New Approach#1
//T(C(N)) and S(C(N))==O(N) as it requires contigous space alloc iteratively
var nextGreaterElements = function(nums) {//nextGreaterElements() methode declare
    const n = nums.length;//nums's length declarr
    const  out = Array(n).fill(-1);//output declare
    const  st= [];//initializing stack

    for (let i = 0; i < 2 * n; i++) {//nums's Length's twicely's iteration
        const num = nums[i % n];//calc nums's length's divisible indx
        while (st.length && nums[st[st.length - 1]] < num) {//chekcing 1st and 
            res[st.pop()] = num;//nums's curr's indx deallocation from stack memory
        }
        if (i < n) st.push(i);//allocating stack's nex indx
    }

    return out;//Printing output
};
//Old Approach
// var nextGreaterElements = function(nums) {
//     let n=nums.length;let out=0; 
//     for(let i=0;i<n;i++){
//       for(let j=i+1;j<n-1;i++){
//             if(nums[j+(n-1)]>=nums[i])out+=Math.max(nums[i],nums[j+(n-1)]+1);
//             else out=-1;
//     }  
//     }return out;
    
// };
