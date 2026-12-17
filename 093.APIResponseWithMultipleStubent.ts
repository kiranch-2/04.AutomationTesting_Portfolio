interface Student {
    id: number;
    name: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
//Represents an API response containing an array of Student objects.
let response: ApiResponse<Student[]> = {
    success: true,
    message: "Students fetched successfully",
    data: [
        { id: 1, name: "Amit" },
        { id: 2, name: "Riya" },
        { id: 3, name: "Rahul" }
    ]
};

response.data.forEach((student) => {
    console.log(student.name);
});