const sanitizeUser = (user)=>{

    const userData = user.toJSON();


    delete userData.password;


    return userData;

};


module.exports = sanitizeUser;