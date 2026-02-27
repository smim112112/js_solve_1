var friends = ["rahim", "karim", "abdul", "sasdd", "heroAlom"];

let biggest = friends[0];

for (let i = 1; i < 5; i++) {
    if (friends[i].length > biggest.length) {
        biggest = friends[i];
    }
}

console.log("Biggest name:", biggest);