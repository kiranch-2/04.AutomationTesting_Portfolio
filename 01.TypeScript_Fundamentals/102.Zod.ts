/*
Does TypeScript Validate API Response Automatically?

TypeScript will not automatically detect this mismatch 
when the JSON is received.

Runtime validation requires additional validation logic or 
libraries such as Zod.

For our current chapter, understanding this limitation is sufficient. 
We will not implement Zod here.

*/

/*
For example, suppose our interface expects:

interface User {
    id: number;
    name: string;
    email: string;
}

But the server sends:

{
    "id": "ABC",
    "name": "Amit",
    "email": 12345
}

The actual data does not match the expected interface.

*/