import { useState } from "react";
import { Input } from "./input";

export function Form() {
    const [formData, setFormData] = useState({
        name: "",
        password: "",
        email: "",
        phoneNumber: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, password, email, phoneNumber } = formData;

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&._-])[A-Za-z\d@$!%*?&._-]{8,}$/
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const phoneRegex = /^\d{10}$/

        if(!name || !password || !email || !phoneNumber) {
            setError("All fields are required.");
            return;
        }

        if(!passwordRegex.test(password)) {
            setError("Password must be at least 8 characters long, contains 1 capital letter, 1 number and 1 special character.");
            return;
        }

        if(!emailRegex.test(email)) {
            setError("Invalid email format.");
            return;
        }

        if(!phoneRegex.test(phoneNumber)) {
            setError("Phone number must be 10 digits.");
            return;
        }

        setError("");
        alert("Form submitted successfully!");

    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h1 className="form__title">Registration Form</h1>
            {error && <p className="form__error">{error}</p>}
            <div className="form__group">
                <div className="form__group--inputs">
                <label className="form__label" htmlFor="name">Name:</label>
                <Input
                    type="text"
                    className="form__input"
                    name="name"
                    value={formData.name}
                    placeholder="Enter your name"
                    onChange={handleChange}
                />
                </div>
                <div className="form__group--inputs">
                <label className="form__label" htmlFor="password">Password:</label>
                <Input
                    type="password"
                    className="form__input"
                    name="password" 
                    value={formData.password}
                    placeholder="Enter your password"
                    onChange={handleChange}
                />
                </div>
                <div className="form__group--inputs">
                <label className="form__label" htmlFor="email">Email:</label>
                <Input
                    type="email"
                    className="form__input"
                    name="email"
                    value={formData.email}
                    placeholder="Enter your email"
                    onChange={handleChange}
                />
                </div>
                <div className="form__group--inputs">
                <label className="form__label" htmlFor="phoneNumber">Phone Number:</label>
                <Input
                    type="text"
                    className="form__input"
                    name="phoneNumber"
                    value={formData.phoneNumber}    
                    placeholder="Enter your phone number"
                    onChange={handleChange}
                />
                </div>
            </div>
            <div className="form__submit">
                <input
                    type="submit"                    
                    value="Submit"
                />
            </div>
        </form>
    );

}