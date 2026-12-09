import { useState } from "react";

function AppointmentBooking() {
    const [formData, setFormData] = useState({
        regNumber: "",
        department: "",
        date: "",
        time: "",
        purpose: "",
    });

    const [appointment, setAppointment] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (new Date(formData.date + "T00:00:00") < today) {
            alert("You cannot select a past date.");
            return;
        }

        setAppointment({ ...formData });
    };

    const resetForm = () => {
        setFormData({
            regNumber: "",
            department: "",
            date: "",
            time: "",
            purpose: "",
        });
        setAppointment(null);
    };

    const todayString = new Date().toLocaleDateString("en-CA");

    return (
        <div className="form-container">
            <div className="form-heading">
                <span className="form-icon">📅</span>
                <div>
                    <h2>Appointment Booking</h2>
                    <p>Schedule an appointment with a university department.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <label>Registration Number</label>
                <input name="regNumber" value={formData.regNumber}
                    onChange={handleChange} placeholder="Enter registration number" required />

                <label>Department</label>
                <select name="department" value={formData.department}
                    onChange={handleChange} required>
                    <option value="">Select department</option>
                    <option>Department of Computing Sciences</option>
                    <option>Academic Affairs</option>
                    <option>Finance Department</option>
                    <option>Student Affairs</option>
                    <option>Admissions Office</option>
                    <option>Library Department</option>
                </select>

                <label>Appointment Date</label>
                <input type="date" name="date" min={todayString}
                    value={formData.date} onChange={handleChange} required />

                <label>Appointment Time</label>
                <input type="time" name="time" value={formData.time}
                    onChange={handleChange} required />

                <label>Purpose of Appointment</label>
                <textarea name="purpose" value={formData.purpose}
                    onChange={handleChange} placeholder="Explain the purpose of your appointment"
                    rows="4" required />

                <button className="primary-btn" type="submit">
                    Book Appointment
                </button>
            </form>

            {appointment && (
                <div className="result-box">
                    <h3>Appointment Booked Successfully!</h3>
                    <p><strong>Registration:</strong> {appointment.regNumber}</p>
                    <p><strong>Department:</strong> {appointment.department}</p>
                    <p><strong>Date:</strong> {appointment.date}</p>
                    <p><strong>Time:</strong> {appointment.time}</p>
                    <p><strong>Purpose:</strong> {appointment.purpose}</p>
                    <button className="secondary-btn" onClick={resetForm}>
                        Book Another Appointment
                    </button>
                </div>
            )}
        </div>
    );
}

export default AppointmentBooking;