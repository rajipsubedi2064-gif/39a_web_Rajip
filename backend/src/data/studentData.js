

export let students = [
    { id: 1, name: "Rajip", course: "BCA" },
    { id: 2, name: "Ram", course: "BIM" },
    { id: 3, name: "Hari", course: "BCA" }
];

export function generateID() {
    return students.length > 0
        ? Math.max(...students.map(s => s.id)) + 1
        : 1;
}
