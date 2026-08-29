const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const sendJson = (res, statusCode, data) => {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(data));
};

const readJsonBody = (req, res, callback) => {
    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        try {
            const data = JSON.parse(body);
            callback(data);
        } catch (error) {
            sendJson(res, 400, { error: "JSON inválido" });
        }
    });
};

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;
    const studentRoute = pathname.match(/^\/students\/(\d+)$/);

    if (req.method === "GET" && pathname === "/students") {
        sendJson(res, 200, repo.getAll());
        return;
    }

    if (req.method === "GET" && studentRoute) {
        const student = repo.getById(Number(studentRoute[1]));

        if (!student) {
            sendJson(res, 404, { error: "Estudiante no encontrado" });
            return;
        }

        sendJson(res, 200, student);
        return;
    }

    if (req.method === "POST" && pathname === "/students") {
        readJsonBody(req, res, (studentData) => {
            const required = ["name", "email", "course", "phone"];
            const missing = required.filter((field) => !studentData || !studentData[field]);

            if (missing.length > 0) {
                sendJson(res, 400, {
                    error: "Faltan campos obligatorios",
                    required,
                    missing
                });
                return;
            }

            const student = repo.create(studentData);
            sendJson(res, 201, student);
        });
        return;
    }

    if (req.method === "PUT" && studentRoute) {
        readJsonBody(req, res, (updateData) => {
            const student = repo.update(Number(studentRoute[1]), updateData);

            if (!student) {
                sendJson(res, 404, { error: "Estudiante no encontrado" });
                return;
            }

            sendJson(res, 200, student);
        });
        return;
    }

    if (req.method === "DELETE" && studentRoute) {
        const student = repo.remove(Number(studentRoute[1]));

        if (!student) {
            sendJson(res, 404, { error: "Estudiante no encontrado" });
            return;
        }

        sendJson(res, 200, student);
        return;
    }

    if (req.method === "POST" && pathname === "/ListByStatus") {
        readJsonBody(req, res, (data) => {
            if (!data || !Object.prototype.hasOwnProperty.call(data, "status")) {
                sendJson(res, 400, { error: "El campo status es obligatorio" });
                return;
            }

            const students = repo.getAll().filter(
                (student) => student.status === data.status
            );
            sendJson(res, 200, students);
        });
        return;
    }

    if (req.method === "POST" && pathname === "/ListByGrade") {
        readJsonBody(req, res, (data) => {
            if (!data || !Object.prototype.hasOwnProperty.call(data, "gpa")) {
                sendJson(res, 400, { error: "El campo gpa es obligatorio" });
                return;
            }

            const students = repo.getAll().filter(
                (student) => student.gpa === data.gpa
            );
            sendJson(res, 200, students);
        });
        return;
    }

    sendJson(res, 404, { error: "Ruta no encontrada" });
});

server.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
});
