import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/utils/db";
import User from "@/models/User";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, email, password, role } = body;

    // ✅ 1. Check for existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists. Please sign in instead." },
        { status: 400 }
      );
    }

    // ✅ 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // ✅ 3. Create new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    // ✅ 4. Determine redirect dashboard
    const dashboard = role === "admin" ? "admin_dashboard" : "student_dashboard";
    const redirectMessage = `User registered successfully. Redirecting to /${dashboard}`;

    // ✅ 5. Return success response
    return NextResponse.json(
      {
        message: redirectMessage,
        user: {
          id: newUser._id.toString(),
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { message: "Registration failed", error: error.message },
      { status: 500 }
    );
  }
}
