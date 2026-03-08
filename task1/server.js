const { log } = require("console");

const fs = require("fs").promises;

const cmd = process.argv[2];
const val = process.argv[3];

const reading = async () => {
  try {
    const data = await fs.readFile("task.json", "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const write = async (task) => {
  try {
    const newtask = JSON.stringify(task, null, 2);
    await fs.writeFile("task.json", newtask);
  } catch (err) {
    console.error("something went wrong in file writing ", err);
  }
};

const main = async () => {
  if (!cmd) {
    console.log("please enter the cmd");
  }

  if (!val) {
    return console.log("please enter the value");
  }
  // ----------------add task ---------------------
  if (cmd == "add") {
    const readedData = await reading();

    const addTask = {
      id: readedData.length + 1,
      task: val,
      status: "pending",
    };
    const chk = readedData.some(
      (taskobj) => taskobj.task.lowercase == val.lowercase,
    );
    if (chk) return console.log("task is already exist");

    readedData.push(addTask);
    await write(readedData);
    console.log("file write successfully");
  }
  // ------------------show task --------------------
  else if (cmd == "show") {
    const readedData = await reading();

    console.log("your tasks are ......");
    readedData.forEach((obj) => {
      console.log(`${obj.id} : ${obj.task} , status : ${obj.status} `);
    });
  }
  // ------------------------delete task -------------------
  else if (cmd == "delete") {
    const readedData = await reading();

    const updatedtask = readedData.filter((obj) => obj.id != Number(val));

    await write(updatedtask);
    console.log("your task is deleted successfully ");
  }
  // ----------------------update task ----------------------
  else if (cmd == "update") {
    const id = process.argv[3];
    const updateVal = process.argv[4];

    const data = await reading();

    const updatedData = data.find((taskobj) => taskobj.id == id);

    if (!updatedData) return console.log("data is not there");

    updatedData.task = updateVal;

    await write(data);
    console.log("task updated ....");
  }
  // --------------status -----------------
  else if (cmd == "complete") {
    const id = process.argv[3];

    const data = await reading();

    const changeStatus = data.find((taskobj) => taskobj.id == id);

    changeStatus.status = "Completed";
    console.log("status updated");

    await write(data);
  }
  // ---------------else ------------------
  else {
    console.log("please enter the valid command ...");
  }
};

main();
