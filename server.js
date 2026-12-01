const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const VERSION = "2.0.0";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        version: VERSION
    });
});

app.get("/api/info", (req, res) => {
    res.json({
        application: "Lab 7 CI/CD Application",
        version: VERSION,
        status: "Running"
    });
});

if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Application running on port ${PORT}`);
        console.log(`Application version: ${VERSION}`);
    });
}

module.exports = app;
