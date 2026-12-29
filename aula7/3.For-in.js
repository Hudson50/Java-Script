const user = {
    name: 'Hudson',
    age: 21,
    Rua: "rua dos bobo"
}

// users.name -> Hudson
// users['name'] -> Hudson


for (let key in user){
    console.log(`${key} : ${user[key]}`)
}