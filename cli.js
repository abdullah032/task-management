import process from "process";

import mongoDB from "./src/models/mongoDB.js";

async function runCli() {
  try {
    let command = process.argv[2];
    let argument = JSON.parse(process.argv[3] || "[]");

    switch (command) {
      case "create":
        let add = await mongoDB.create(argument);
        console.log(add);
        break;
      case "delete":
        let remove = await mongoDB.del(argument);
        console.log(remove);
        break;
      case "list":
        let list = await mongoDB.find(argument);
        console.log(JSON.parse(list));
        break;
      default:
        console.log("Command not found");
    }
  } catch (error) {
    console.log(error);
  }
}

runCli();
