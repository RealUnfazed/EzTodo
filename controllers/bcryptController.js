const bcrypt = require("bcrypt");

async function hashIt(inputKey) {
  var hashedPassword = await bcrypt.hash(inputKey, 10);
  return hashedPassword;
}
function compareKey(old, current) {
  return bcrypt.compare(old, current);
}
module.exports = {
  hashIt: hashIt,
  compareKey: compareKey,
};
