interface Student {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
}

async function getStudents(): Promise<void> {

    try {

        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        // Store API response in an array
        let students: Student[] = await response.json();

        // Display total records
        console.log("Total Students:", students.length);

        // Display all student records
        console.log("All Students:");

        students.forEach((student) => {
            console.log(student.id, student.name);
        });

        // Find a student using ID
        let result = students.find((student) => {
            return student.id === 2;
        });

        console.log("Searched Student:", result);

        // Find students id greater then 5
        let toppers = students.filter((student) => {
            return student.id > 5;
        });

        console.log("Toppers:", toppers);

        // Create an array containing only student names
        let studentNames = students.map((student) => {
            return student.name;
        });

        console.log("Student Names:", studentNames);

    }
    catch (error) {

        console.log("Error:", error);

    }

}

getStudents();