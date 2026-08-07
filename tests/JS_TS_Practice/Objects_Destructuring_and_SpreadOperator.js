const loginData={
    user: 'admin',
    pass: 'admin@123',
    expectedtitle: 'Dashboard'
}
console.log(`login username password ${loginData.user} ${loginData.pass} ${loginData.expectedtitle} `);
//De-Structuring of Object
const {user,pass, expectedtitle}= loginData;
console.log('*************');
console.log(user);
console.log(pass);
console.log(expectedtitle);

