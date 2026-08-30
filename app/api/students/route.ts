import { students } from "@/data/students";
import { NextResponse } from "next/server";
import { studentSchema } from "@/schemas/student";

export async function GET() {
  return NextResponse.json(students);
}

export async function POST(request: Request) {
  
  const body = await request.json();
  const result = studentSchema.safeParse(body);

  if (!result.success) {
  return NextResponse.json(
    {
      message: "Invalid student data",
      errors: result.error.flatten().fieldErrors,
    },
    { status: 400 }
  );
  }

  const newStudent = {
  id: students.length + 1,
  ...result.data,
};

students.push(newStudent);
  
 return NextResponse.json(newStudent, {
 status: 201,
});
}