import { useState } from "react";

function StudentRegistration() {
    const [formData, setFormData] = useState({
        fullName: "",
        regNumber: "",
        email: "",
        programme: "",
        year: "",
    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        setResult({ ...formData });
    };

    const resetForm = () => {
        setFormData({
            fullName: "",
            regNumber: "",
            email: "",
            programme: "",
            year: "",
        });
        setResult(null);
    };

    return (
        <div className="form-container">
            <div className="form-heading">
                <span className="form-icon">🎓</span>
                <div>
                    <h2>Student Registration</h2>
                    <p>Register your academic details with the university.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <label>Full Name</label>
                <input name="fullName" value={formData.fullName}
                    onChange={handleChange} placeholder="Enter your full name" required />

                <label>Registration Number</label>
                <input name="regNumber" value={formData.regNumber}
                    onChange={handleChange} placeholder="Enter registration number" required />

                <label>Email Address</label>
                <input type="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="Enter email address" required />

                <label>Programme</label>
                <select name="programme" value={formData.programme}
                    onChange={handleChange} required>
                    <option value="">Select programme</option>
                    <option>BSc Software Engineering</option>
                    <option>BSc Computer Science</option>
                    <option>BSc Information Technology</option>
                    <option>BSc Applied Computer Science</option>
                    <option>Bachelor of Business Administration</option>
                    <option>Bachelor of Education</option>
                </select>

                <label>Year of Study</label>
                <select name="year" value={formData.year}
                    onChange={handleChange} required>
                    <option value="">Select year</option>
                    <option>Year 1</option>
                    <option>Year 2</option>
                    <option>Year 3</option>
                    <option>Year 4</option>
                    <option>Year 5</option>
                </select>

                <button className="primary-btn" type="submit">
                    Register Student
                </button>
            </form>

            {result && (
                <div className="result-box">
                    <h3>Registration Successful!</h3>
                    <p><strong>Name:</strong> {result.fullName}</p>
                    <p><strong>Registration:</strong> {result.regNumber}</p>
                    <p><strong>Email:</strong> {result.email}</p>
                    <p><strong>Programme:</strong> {result.programme}</p>
                    <p><strong>Year:</strong> {result.year}</p>
                    <button className="secondary-btn" onClick={resetForm}>
                        Confirm & Register Another Student
                    </button>
                </div>
            )}
        </div>
    );
}

export default StudentRegistration;