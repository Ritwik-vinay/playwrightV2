const environment = {
    qa: "https://qa.company.com",
    stage: "https://stage.company.com",
    prod: "https://company.com"
}

console.log(environment);

for (const env in environment) {
    console.log(env);
}
for(const value of Object.values(environment)){
    console.log(value);
    
}