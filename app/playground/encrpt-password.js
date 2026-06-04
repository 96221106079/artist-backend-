const bcryptjs = require('bcryptjs');
async function register(password){
    //1. generate salt
const salt = await bcryptjs.genSalt();
console.log('salt', salt, salt.length)
    //2. using salt generate hash password
    const encrptPassword = await bcryptjs.hash(password , salt)
console.log('password', encrptPassword,encrptPassword.length)
}
register('secret123');