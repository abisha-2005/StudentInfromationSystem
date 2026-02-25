import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase";
import { db } from "../firebase/firebase";
import { doc, getDoc } from "firebase/firestore";
import Navbar from "../component/Navbar";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

type StudentData = {
  name: string;
  rollno: number;
  department: string;
  semester: number;
  attendance: number;
  maths: number;
  physics: number;
  chemistry: number;
  CS: number;
};

const StudentDashboard = () => {
  const [student, setStudent] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const ref = doc(db, "user", user.uid); // 🔑 collection name = user
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setStudent(snap.data() as StudentData);
      }

      setLoading(false);
    };

    fetchStudent();
  }, []);

  if (loading) return <h2 style={{ padding: 20 }}>Loading dashboard...</h2>;
  if (!student) return <h2 style={{ padding: 20 }}>No student data found</h2>;

  const marksData = [
    { subject: "Maths", marks: student.maths },
    { subject: "Physics", marks: student.physics },
    { subject: "Chemistry", marks: student.chemistry },
    { subject: "CS", marks: student.CS },
  ];

  return (
    <>
      <Navbar />

      <div style={{ padding: 20 }}>
        <h1>🎓 Student Dashboard</h1>

        {/* PROFILE */}
        <div style={cardStyle}>
          <h3>{student.name}</h3>
          <p>Roll No: {student.rollno}</p>
          <p>Department: {student.department}</p>
          <p>Semester: {student.semester}</p>
        </div>

        {/* MARKS */}
        <div style={cardStyle}>
          <h3>📊 Marks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={marksData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="marks" stroke="#4f46e5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ATTENDANCE */}
        <div style={cardStyle}>
          <h3>📅 Attendance</h3>
          <p>{student.attendance}%</p>
        </div>
      </div>
    </>
  );
};

const cardStyle: React.CSSProperties = {
  background: "#fff",
  padding: 20,
  marginBottom: 20,
  borderRadius: 10,
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

export default StudentDashboard;