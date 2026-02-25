import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <h1 style={title}>🎓 EduTrack</h1>
      <p style={subtitle}>Student & Teacher Management Portal</p>

      <div style={buttonContainer}>
        <button
          style={studentButton}
          onClick={() => navigate("/login?role=student")}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#4338ca")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#4f46e5")
          }
        >
          Student Login
        </button>

        <button
          style={teacherButton}
          onClick={() => navigate("/login?role=teacher")}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "#047857")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "#059669")
          }
        >
          Teacher Login
        </button>
      </div>
    </div>
  );
};

/* ---------- STYLES ---------- */

const container: React.CSSProperties = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
};

const title: React.CSSProperties = {
  fontSize: "42px",
  marginBottom: "10px",
};

const subtitle: React.CSSProperties = {
  fontSize: "16px",
  color: "#555",
  marginBottom: "40px",
};

const buttonContainer: React.CSSProperties = {
  display: "flex",
  gap: "25px", // 👈 GAP BETWEEN BUTTONS
};

const commonButton: React.CSSProperties = {
  padding: "14px 32px",
  fontSize: "16px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
  color: "#fff",
  transition: "all 0.3s ease",
};

const studentButton: React.CSSProperties = {
  ...commonButton,
  backgroundColor: "#4f46e5",
};

const teacherButton: React.CSSProperties = {
  ...commonButton,
  backgroundColor: "#059669",
};

export default LandingPage;