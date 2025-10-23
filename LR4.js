function Callback(url,callback) {
  fetch("https://jsonplaceholder.typicode.com/"+url)
    .then(data => data.json())
    .then(data => callback(data))
}
function Posts(){
    Callback("posts", a => console.log(a.sort((a,b)=> b.title.length - a.title.length)))
}
function Comments(){
    Callback("comments", a => console.log(a.sort((a,b)=> a.name.length - b.name.length)))
}
function Users(){
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(data => data.json())
    .then(data => data.map(pole => ({
        id: pole.id,
        name: pole.name,
        username: pole.username,
        email: pole.email,
        phone: pole.phone
    })))
    .then(data => console.log(data))
}
function Todos(){
    fetch("https://jsonplaceholder.typicode.com/todos")
    .then(data => data.json())
    .then(data => data.filter(a => !a.completed))
    .then(data => console.log(data))
}
async function AsyncA(){
    let Post = await fetch("https://jsonplaceholder.typicode.com/posts")
    Post = await Post.json()
    Post = Post.sort((a,b)=> b.title.length - a.title.length)
    let Comms = await fetch("https://jsonplaceholder.typicode.com/comments")
    Comms = await Comms.json()
    Comms = Comms.sort((a,b)=> a.name.length - b.name.length)
    console.log(Post, Comms)
}
async function AsyncB() {
    let users = await fetch("https://jsonplaceholder.typicode.com/users");
    users = await users.json();
    users = users.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
    let todos = await fetch("https://jsonplaceholder.typicode.com/todos");
    todos = await todos.json();
    todos = todos.filter(todo => !todo.completed);
    console.log(users, todos)
}
Posts()
Comments()
Users()
Todos()
AsyncA()
AsyncB()