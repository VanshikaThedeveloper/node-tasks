// passsword manager cli app

const fs = require("fs").promises;

const cmd = process.argv[2];
const site = process.argv[3];
const password = process.argv[4];

const reading = async () => {
  try {
    const data = await fs.readFile("data.json", "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const writing = async (Newdata) => {
  try {
    const newEntry = JSON.stringify(Newdata, null, 2);
    await fs.writeFile("data.json", newEntry);
  } catch (err) {
    return console.error("something went wrong ", err.message);
  }
};

const main = async () => {
  if (!cmd) return console.log("enter the cmd .....");

  // --------------- add --------------------
  if (cmd == "add") {
    if (!site || !password)
      return console.log("enter the site and password  ....");
    const data = await reading();

    const chk = data.some(
      (obj) => obj.site.toLowerCase() == site.toLowerCase(),
    );

    if (chk) {
      return console.log("site already exist.....");
    }

    const addPwd = {
      site: site,
      password: password,
    };

    data.push(addPwd);

    await writing(data);
    console.log("data added successfully ");
  }
  // --------------- delete --------------------
  else if (cmd == "delete") {
    if (!site) return console.log("enter the site ....");
    const data = await reading();

    const title = process.argv[3];
    const updatedData = data.filter(
      (obj) => obj.site.toLowerCase() != title.toLowerCase(),
    );

    await writing(updatedData);
    console.log(`${title} data deleted successfully ....`);
  }
  // --------------- show --------------------
  else if (cmd == "show") {
    const data = await reading();

    console.log("your  sites with password  data ..............");
    if (data.length > 0) {
      data.forEach((obj) => {
        console.log(`site : ${obj.site} , password : ${obj.password}`);
      });
    }
  }
  // ----------------update--------------
  else if (cmd == "update") {
    if (!site || !password)
      return console.log("enter the site and password  ....");
    const data = await reading();

    const updatedData = data.find(
      (obj) => obj.site.toLowerCase() == site.toLowerCase(),
    );
    updatedData.password = password;

    await writing(data);
    console.log(`your ${site} data has been upadted `);
  } else {
    console.log("enter the valid cmd ..... like show , add , delete ");
  }
};

main();
