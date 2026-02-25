import { useEffect, useState } from "react";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import Navbar from "../component/Navbar";

type Student = {
  id: string;
  name: string;
  rollno: string;
  role: string;
  maths: number;
  physics: number;
  chemistry: number;
  cs: number;
  attendance: number;
};

const TeacherDashboard = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      const snapshot = await getDocs(collection(db, "user"));

      const list: Student[] = snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Student, "id">),
        }))
        .filter((user) => user.role === "student"); // ✅ ONLY STUDENTS

      setStudents(list);
      setLoading(false);
    };

    fetchStudents();
  }, []);

  const updateStudent = async (student: Student) => {
    const ref = doc(db, "users", student.id);

    await updateDoc(ref, {
      maths: student.maths,
      physics: student.physics,
      chemistry: student.chemistry,
      cs: student.cs,
      attendance: student.attendance,
    });

    alert("Student updated successfully ✅");
  };

  if (loading) return <h2 style={{ padding: 20 }}>Loading students...</h2>;

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h1>👩‍🏫 Teacher Dashboard</h1>

        {students.length === 0 && (
          <p>No students found in database</p>
        )}

        {students.map((s) => (
          <div key={s.id} style={cardStyle}>
            <h3>{s.name} ({s.rollno})</h3>

            <input
              type="number"
              value={s.maths}
              onChange={(e) =>
                setStudents((prev) =>
                  prev.map((st) =>
                    st.id === s.id ? { ...st, maths: +e.target.value } : st
                  )
                )
              }
              placeholder="Maths"
            />

            <input
              type="number"
              value={s.physics}
              onChange={(e) =>
                setStudents((prev) =>
                  prev.map((st) =>
                    st.id === s.id ? { ...st, physics: +e.target.value } : st
                  )
                )
              }
              placeholder="Physics"
            />

            <input
              type="number"
              value={s.chemistry}
              onChange={(e) =>
                setStudents((prev) =>
                  prev.map((st) =>
                    st.id === s.id ? { ...st, chemistry: +e.target.value } : st
                  )
                )
              }
              placeholder="Chemistry"
            />

            <input
              type="number"
              value={s.cs}
              onChange={(e) =>
                setStudents((prev) =>
                  prev.map((st) =>
                    st.id === s.id ? { ...st, cs: +e.target.value } : st
                  )
                )
              }
              placeholder="CS"
            />

            <input
              type="number"
              value={s.attendance}
              onChange={(e) =>
                setStudents((prev) =>
                  prev.map((st) =>
                    st.id === s.id ? { ...st, attendance: +e.target.value } : st
                  )
                )
              }
              placeholder="Attendance"
            />

            <br /><br />
            <button onClick={() => updateStudent(s)}>Save</button>
          </div>
        ))}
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

export default TeacherDashboard;