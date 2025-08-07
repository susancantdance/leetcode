/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function (tokens) {
  let stacky = [];

  for (let i = 0; i < tokens.length; i++) {
    if (Number.isInteger(+tokens[i])) {
      stacky.push(+tokens[i]);
      console.log(stacky);
    } else if (tokens[i] == "+") {
      stacky.push(stacky.pop() + stacky.pop());
      console.log(stacky);
    } else if (tokens[i] == "-") {
      stacky.push(-1 * (stacky.pop() - stacky.pop()));
      console.log(stacky);
    } else if (tokens[i] == "/") {
      let den = stacky.pop();
      let num = stacky.pop();
      let ans = num / den;
      if (ans <= 0) {
        stacky.push(Math.ceil(ans));
      } else {
        stacky.push(Math.floor(ans));
      }
      console.log(stacky);
    } else if (tokens[i] == "*") {
      stacky.push(stacky.pop() * stacky.pop());
      console.log(stacky);
    }
  }
  console.log(stacky);
  return stacky[0];
};
