
import { useState } from 'react'
import './App.css'

function Register() {

  // Text fields
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");

  // Radio & Select
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");

  // Checkboxes
  const [hobbies, setHobbies] = useState([]);

  // Options declared as arrays
  const genderOptions = [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
    { label: "Others", value: "Others" },
  ];

  const hobbyOptions = [
    { label: "Music", value: "Music" },
    { label: "Movies", value: "Movies" },
    { label: "Plastic Model", value: "Plastic Model" },
  ];

  const roleOptions = [
    { label: "General Staff", value: "General staff" },
    { label: "Developer", value: "Developer" },
    { label: "System Analyst", value: "System Analyst" },
  ];

  // Checkbox handler
  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) => prev.filter((item) => item !== targetValue));
    } else {
      setHobbies((prev) => [...prev, targetValue]);
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Registration Form</h2>

      {/* Username */}
      <div>
        Username:
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      {/* Firstname */}
      <div>
        Firstname:
        <input
          type="text"
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
        />
      </div>

      {/* Lastname */}
      <div>
        Lastname:
        <input
          type="text"
          value={lastname}
          onChange={(e) => setLastname(e.target.value)}
        />
      </div>

      {/* Gender */}
      <div>
        Gender:
        {genderOptions.map((g) => (
          <label key={g.value} style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              name="gender"
              value={g.value}
              onChange={(e) => setGender(e.target.value)}
            />
            {g.label}
          </label>
        ))}
      </div>

      {/* Hobbies */}
      <div>
        Hobbies:
        {hobbyOptions.map((h) => (
          <label key={h.value} style={{ marginLeft: "10px" }}>
            <input
              type="checkbox"
              value={h.value}
              onChange={onHobbiesToggle}
            />
            {h.label}
          </label>
        ))}
      </div>

      {/* Role */}
      <div>
        Apply Role:
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">-- Select Role --</option>
          {roleOptions.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <hr />

      {/* Display Input Data */}
      <h3>Entered Information</h3>
      <p>Username: {username}</p>
      <p>Firstname: {firstname}</p>
      <p>Lastname: {lastname}</p>
      <p>Gender: {gender}</p>
      <p>Hobbies: {hobbies.join(", ")}</p>
      <p>Role: {role}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <Register />
    </div>
  );
}

export default App;