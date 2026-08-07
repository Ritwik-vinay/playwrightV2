const users=[
    {
        user1: "admin",
        password1: "pass@123"
    },
    {
        user1: "admin2",
        password1:"pass@222"
    }
]
for(const user of users){
    console.log(`Testing login for ${user.user1}`);
    
}
for(const u of users){
    console.log(`Testing login password for ${u.password1}`);
    
}