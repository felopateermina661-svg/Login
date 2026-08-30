import { students } from "@/data/students";
import { studentSchema } from "@/schemas/student";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const student = students.find(
    (student) => student.id === Number(id)
  );

  if (!student) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(student);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const studentIndex = students.findIndex(
    (student) => student.id === Number(id)
  );

  if (studentIndex === -1) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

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

  students[studentIndex] = {
    id: Number(id),
    ...result.data,
  };

  return NextResponse.json(students[studentIndex]);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const studentIndex = students.findIndex(
    (student) => student.id === Number(id)
  );

  if (studentIndex === -1) {
    return NextResponse.json(
      { message: "Student not found" },
      { status: 404 }
    );
  }

  const deletedStudent = students.splice(studentIndex, 1);

  return NextResponse.json({
    message: "Student deleted successfully",
    student: deletedStudent[0],
  });
}