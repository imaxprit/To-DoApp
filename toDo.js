let  todo = [];

let choice = prompt("Please enter your choice");

while (true) {
    if (choice == "quit") {
        console.log("quitting app...");
        break;
    }

    if (choice == "list") {
        console.log("-------------------");
        for (let i=0; i<todo.length; i++) {
            console.log(i,todo[i]);
        }
        console.log("-------------------");

    } else if (choice == "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");

    } else if (choice == "delete") {
        let idx = prompt("please enter the task index");
        todo.splice(idx,1);
        console.log("task deleted");
        
    } else {
        console.warn("Wrong Choice!!");
    }

    choice = prompt("Please enter your choice");
}