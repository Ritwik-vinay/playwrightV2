//Arrays : Stores Multiple Values 

const browsers=["chrome","firfox","Edge"];

for(let i =0; i<browsers.length;i++){
    console.log(browsers[i]);
}

for(const j of  browsers){
    console.log(j);
}
//Objects : Stores key value pair

const users={
    user1 : 'admin',
    user2: 'sales',
    user3: 'service'
}

for(const user in  users){
    console.log(user, users[user]);
    
}

console.log(browsers[1]);
console.log(users);

