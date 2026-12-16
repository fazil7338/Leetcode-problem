
var longestSubarray = function(nums) {
    let n = nums.length;

    let left = new Array(n).fill(1);
    let right = new Array(n).fill(1);

    // Longest non-decreasing subarray ending at i
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    // Longest non-decreasing subarray starting at i
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = Math.max(...left);

    // Try replacing one element
    for (let i = 0; i < n - 1; i++) {
        if (nums[i] > nums[i + 1]) {

            // Replace nums[i]
            let l = (i > 0 && nums[i - 1] > nums[i + 1])
                ? 0 : (i > 0 ? left[i - 1] : 0);

            ans = Math.max(ans, l + 1 + right[i + 1]);

            // Replace nums[i + 1]
            let r = (i + 2 < n && nums[i] > nums[i + 2])
                ? 0 : (i + 2 < n ? right[i + 2] : 0);

            ans = Math.max(ans, left[i] + 1 + r);
        }
    }

    return ans;
};
