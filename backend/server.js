let app = require("./src/app.js");

app.listen(process.env.PORT, () => {
    console.log(`Server Started on port ${process.env.PORT}`);
})