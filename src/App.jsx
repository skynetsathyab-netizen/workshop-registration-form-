import React, { useState } from "react";

export default function App() {
  const [participants, setParticipants] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    workshop: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicate = participants.find(
      (item) =>
        item.email.toLowerCase() === form.email.toLowerCase()
    );

    if (duplicate) {
      setMessage("❌ Email already registered");
      return;
    }

    setParticipants([...participants, form]);

    setMessage(
      `🎉 Registration Successful! Welcome ${form.name}`
    );

    setForm({
      name: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      address: "",
      workshop: "",
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "40px",
        fontFamily: "Segoe UI",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(15px)",
          borderRadius: "20px",
          padding: "40px",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "30px",
            color: "#fff",
          }}
        >
          Workshop Registration Form
        </h1>

        {message && (
          <div
            style={{
              background: "#22c55e",
              color: "#fff",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <h2 style={title}>
            Participant Information
          </h2>

          <div style={row}>
            <input
              style={input}
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              style={input}
              type="email"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div style={row}>
            <input
              style={input}
              placeholder="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <input
              style={input}
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div style={row}>
            <select
              style={input}
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Gender
              </option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <select
              style={input}
              name="workshop"
              value={form.workshop}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Workshop
              </option>
              <option>
                React Development
              </option>
              <option>UI / UX Design</option>
              <option>
                Web Development
              </option>
              <option>AI Workshop</option>
            </select>
          </div>

          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            required
            style={{
              width: "100%",
              minHeight: "120px",
              padding: "15px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              marginBottom: "20px",
              resize: "none",
              fontSize: "15px",
            }}
          />

          <button style={button}>
            Register Now
          </button>
        </form>

        <h2
          style={{
            marginTop: "40px",
            marginBottom: "20px",
            color: "#fff",
          }}
        >
          Registered Participants
        </h2>

        <table
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.85)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <thead>
            <tr>
              <th style={th}>Name</th>
              <th style={th}>Email</th>
              <th style={th}>Phone</th>
              <th style={th}>DOB</th>
              <th style={th}>Gender</th>
              <th style={th}>Workshop</th>
            </tr>
          </thead>

          <tbody>
            {participants.map((p, index) => (
              <tr key={index}>
                <td style={td}>{p.name}</td>
                <td style={td}>{p.email}</td>
                <td style={td}>{p.phone}</td>
                <td style={td}>{p.dob}</td>
                <td style={td}>{p.gender}</td>
                <td style={td}>{p.workshop}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const row = {
  display: "flex",
  gap: "20px",
  marginBottom: "20px",
};

const input = {
  flex: 1,
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
  fontSize: "15px",
};

const button = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius: "10px",
  background:
    "linear-gradient(135deg,#ec4899,#f43f5e)",
  color: "white",
  fontSize: "18px",
  cursor: "pointer",
};

const title = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#fff",
};

const th = {
  padding: "15px",
  textAlign: "left",
  color: "#111827",
  fontWeight: "700",
};

const td = {
  padding: "15px",
  borderTop: "1px solid #e5e7eb",
  color: "#111827",
};