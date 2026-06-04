const jwt = require('jwt');
const userId = 1;
const token = jwt.sign(userId, 'jwtsecret123');
console.log(token)