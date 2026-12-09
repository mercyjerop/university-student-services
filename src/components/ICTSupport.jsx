import { useState } from "react";

function ICTSupport() {
    const [formData, setFormData] = useState({
        email: "",
        category: "",
        priority: "",
        description: "",
    });

    const [ticket, setTicket] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const reference = "ICT-" + Date.now().toString().slice(-8);

        setTicket({
            ...formData,
            reference,
            status: "Pending",
        });
    };

    const resetForm = () => {
        setFormData({
            email: "",
            category: "",
            priority: "",
            description: "",
        });
        setTicket(null);
    };

    return (
        <div className="form-container">
            <div className="form-heading">
                <span className="form-icon">💻</span>
                <div>
                    <h2>ICT Support Request</h2>
                    <p>Report technical problems and get assistance.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <label>Student Email</label>
                <input type="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="Enter your university email" required />

                <label>Problem Category</label>
                <select name="category" value={formData.category}
                    onChange={handleChange} required>
                    <option value="">Select problem category</option>
                    <option>LMS</option>
                    <option>Student Portal</option>
                    <option>Internet</option>
                    <option>Email</option>
                </select>

                <label>Priority Level</label>
                <select name="priority" value={formData.priority}
                    onChange={handleChange} required>
                    <option value="">Select priority</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <label>Problem Description</label>
                <textarea name="description" value={formData.description}
                    onChange={handleChange} rows="5"
                    placeholder="Describe the technical problem..." required />

                <button className="primary-btn" type="submit">
                    Submit Support Request
                </button>
            </form>

            {ticket && (
                <div className="result-box">
                    <h3>Support Ticket Generated!</h3>
                    <p><strong>Reference:</strong> {ticket.reference}</p>
                    <p><strong>Email:</strong> {ticket.email}</p>
                    <p><strong>Category:</strong> {ticket.category}</p>
                    <p><strong>Priority:</strong> {ticket.priority}</p>
                    <p><strong>Description:</strong> {ticket.description}</p>
                    <p><strong>Status:</strong> <span className="pending">{ticket.status}</span></p>
                    <button className="secondary-btn" onClick={resetForm}>
                        Submit Another Request
                    </button>
                </div>
            )}
        </div>
    );
}

export default ICTSupport;