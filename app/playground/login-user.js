const bcryptjs = require('bycrptjs');
// one way hasing also 
async function loginUser(password){
    const hashPassword = '2345678o8iuyjhgfdsdfvwdfgnh';
    const salt = hashPassword.slice(0,11);
    console.log(salt);
    const newHashPassword = await bcryptjs.hash(password, salt);
    if(newHashPassword == hashPassword){
        console.log('valid');

    }else{
        console.log('invalid')
    }
}
loginUser('secret1234');