const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const renderView = (res, viewName, data) => {
    const filePath = path.join(__dirname, "views", `${viewName}.hbs`);

    fs.readFile(filePath, "utf8", (err, templateData) => {
        if (err) {
            res.statusCode = 500;
            res.end("Error interno del servidor");
            return;
        }

        const template = handlebars.compile(templateData);
        const html = template(data);

        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
    });
};

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;

    if (pathname === "/") {
        renderView(res, "home", {
            title: "Servidor con Handlebars 🚀",
            welcomeMessage: "Bienvenido al laboratorio de Node.js",
            day: new Date().toLocaleDateString("es-PE"),
            students: ["Ana", "Luis", "Pedro", "María"]
        });
        return;
    }

    if (pathname === "/about") {
        renderView(res, "about", {
            courseName: "Desarrollo Web con Node.js",
            teacher: "Prof. Arévalo Sermeño, Edwin",
            date: "29 de agosto de 2026",
            section: "A",
            description: "Este curso aborda el desarrollo de aplicaciones web con JavaScript, servidores HTTP y plantillas dinámicas con Handlebars."
        });
        return;
    }

    if (pathname === "/students") {
        const students = [
            { name: "Ana", grade: 18 },
            { name: "Luis", grade: 15 },
            { name: "Pedro", grade: 12 },
            { name: "María", grade: 20 },
            { name: "José", grade: 16 }
        ].map((student) => ({
            ...student,
            passed: student.grade > 15
        }));

        renderView(res, "students", {
            title: "Notas de estudiantes",
            students
        });
        return;
    }

    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});