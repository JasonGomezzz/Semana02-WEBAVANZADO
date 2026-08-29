let students = [
    {
        id: 1,
        name: "Ana",
        grade: 18,
        age: 21,
        email: "ana.torres@ejemplo.com",
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 17.5,
        status: "Activo",
        admissionDate: "2023-03-01"
    },
    {
        id: 2,
        name: "Luis",
        grade: 14,
        age: 22,
        email: "luis.mendoza@ejemplo.com",
        phone: "+51 976543210",
        enrollmentNumber: "2025002",
        course: "Diseño y Desarrollo de Software C24",
        year: 2,
        subjects: ["Programación Web", "Matemática", "Inglés"],
        gpa: 14.8,
        status: "Inactivo",
        admissionDate: "2024-03-04"
    },
    {
        id: 3,
        name: "Pedro",
        grade: 16,
        age: 20,
        email: "pedro.ramirez@ejemplo.com",
        phone: "+51 965432109",
        enrollmentNumber: "2025003",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Programación Web", "Redes"],
        gpa: 17.5,
        status: "Activo",
        admissionDate: "2023-03-01"
    }
];

const getAll = () => students;

const getById = (id) => students.find((student) => student.id === id);

const create = (student) => {
    const nextId = students.length > 0
        ? Math.max(...students.map((item) => item.id)) + 1
        : 1;
    const newStudent = { ...student, id: nextId };

    students.push(newStudent);
    return newStudent;
};

const update = (id, updateData) => {
    const index = students.findIndex((student) => student.id === id);

    if (index === -1) {
        return null;
    }

    students[index] = {
        ...students[index],
        ...updateData,
        id
    };

    return students[index];
};

const remove = (id) => {
    const index = students.findIndex((student) => student.id === id);

    if (index === -1) {
        return null;
    }

    return students.splice(index, 1)[0];
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
