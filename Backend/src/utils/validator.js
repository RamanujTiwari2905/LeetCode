const validator = require('validator');
const validate = (data)=>{
    const mandotaryField = ['firstName', 'emailId','password'];
    const isAllowed = mandotaryField.every((k)=> Object.keys(data).includes(k));

    if(!isAllowed)
        throw new Error("Some field Missing");
    if(!validator.isEmail(data.emailId))
        throw new Error("Invalid emailId");
    if(!validator.isStrongPassword(data.password))
        throw new Error("Not a Strong Password");

}
module.exports = validate;