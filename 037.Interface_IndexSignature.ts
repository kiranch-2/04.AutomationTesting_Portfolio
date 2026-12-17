/*
Sometimes we do not know the exact property names in advance.

For example, suppose we want to create an object that stores the marks of different students.

The property names may be student names, which are not known beforehand.

In such situations, we can use an Index Signature.
*/
interface StudentMarks {
    [studentName: string]: number;
}

let marks: StudentMarks = {
    Rahul: 85,
    Priya: 90,
    Amit: 78
};

console.log(marks.Rahul);
console.log(marks.Priya);
marks.Karan = 88;  // Works
//marks.Karan = "Good";  // error