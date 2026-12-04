// Monta a pasta dist/ para deploy: o index.html fica na raiz e os caminhos "../" viram "./".
// O CSS do Tailwind é gerado direto em dist/output.css pelo script "build" do package.json.
const fs = require("fs");

fs.mkdirSync("dist", { recursive: true });

const html = fs.readFileSync("src/index.html", "utf8").replaceAll('"../', '"./');
fs.writeFileSync("dist/index.html", html);
fs.copyFileSync("src/script.js", "dist/script.js");

fs.cpSync("img", "dist/img", { recursive: true });
fs.copyFileSync("favicon.png", "dist/favicon.png");

console.log("dist/ pronto");
