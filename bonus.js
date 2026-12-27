// Bonus (2 grades): Solve the LeetCode problem "Remove Element" (27).
// Remove all occurrences of val in-place and return the number of remaining
// elements. The first k positions must contain the remaining elements.

/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let k = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
};

export { removeElement };
