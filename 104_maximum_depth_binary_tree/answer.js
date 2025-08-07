/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */

var maxDepth = function (root) {
  if (root === null) {
    return 0;
  }
  return recurseDepth(root, 1);
};

const recurseDepth = function (root, max) {
  console.log(max);
  if (root === null) {
    return max;
  }
  if (root.left !== null || root.right !== null) {
    max++;
  }
  return Math.max(recurseDepth(root.left, max), recurseDepth(root.right, max));
};
