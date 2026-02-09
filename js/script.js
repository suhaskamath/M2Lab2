
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('empForm');
    const tableBody = document.querySelector('#employeeTable tbody');

    const employees = [
        // { id: '12345678', name: 'John Doe', extension: '1234', email: 'john@example.com', department: 'Engineering', title: 'Engineer' }
    ];


    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const id = document.getElementById('id').value;
        const name = document.getElementById('name').value;
        const extension = document.getElementById('extension').value;
        const email = document.getElementById('email').value;
        const department = document.getElementById('department').value;




        const newEmployee = { id, name, extension, email, department };
        employees.push(newEmployee);

        console.log("ID: " + id);
        console.log("Name: " + name);
        console.log("Extension: " + extension);
        console.log("Email: " + email);
        console.log("Department: " + department);


        form.reset();
    });
});
