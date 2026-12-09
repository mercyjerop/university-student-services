import { useState } from "react";

function ServiceFeedback() {
    const [formData, setFormData] = useState({
        category: "",
        rating: "",
        comments: "",
        anonymous: false,
    });

    const [feedback, setFeedback] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFeedback({ ...formData });
    };

    const resetForm = () => {
        setFormData({
            category: "",
            rating: "",
            comments: "",
            anonymous: false,
        });
        setFeedback(null);
    };

    return (
        <div className="form-container">
            <div className="form-heading">
                <span className="form-icon">⭐</span>
                <div>
                    <h2>University Service Feedback</h2>
                    <p>Share your experience and help us improve.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <label>Service Category</label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select service</option>
                    <option>Student Registration</option>
                    <option>Academic Affairs</option>
                    <option>Library Services</option>
                    <option>ICT Support</option>
                    <option>Finance Services</option>
                    <option>Student Affairs</option>
                </select>

                <label>Satisfaction Rating</label>
                <div className="rating-group">
                    {[1, 2, 3, 4, 5].map((number) => (
                        <label key={number}>
                            <input
                                type="radio"
                                name="rating"
                                value={number}
                                checked={formData.rating === String(number)}
                                onChange={handleChange}
                                required
                            />
                            <span>{number} ⭐</span>
                        </label>
                    ))}
                </div>

                <label>Feedback Comments</label>
                <textarea
                    name="comments"
                    value={formData.comments}
                    onChange={handleChange}
                    maxLength="500"
                    rows="5"
                    placeholder="Write your comments..."
                    required
                />

                <p className="character-counter">
                    {formData.comments.length}/500 characters
                </p>

                <label className="checkbox-option">
                    <input
                        type="checkbox"
                        name="anonymous"
                        checked={formData.anonymous}
                        onChange={handleChange}
                    />
                    Submit anonymously
                </label>

                <button className="primary-btn" type="submit">
                    Submit Feedback
                </button>
            </form>

            {feedback && (
                <div className="result-box">
                    <h3>Thank You for Your Feedback!</h3>
                    <p>Your feedback has been submitted successfully.</p>
                    <p><strong>Service:</strong> {feedback.category}</p>
                    <p><strong>Rating:</strong> {feedback.rating}/5</p>
                    <p><strong>Comments:</strong> {feedback.comments}</p>
                    <p>
                        <strong>Anonymous:</strong>{" "}
                        {feedback.anonymous ? "Yes" : "No"}
                    </p>

                    <button className="secondary-btn" onClick={resetForm}>
                        Submit More Feedback
                    </button>
                </div>
            )}
        </div>
    );
}

export default ServiceFeedback;