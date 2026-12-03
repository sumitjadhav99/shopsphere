import { useState } from 'react';
import "../styles/RegisterPage.css"

const RegisterPage = () => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');

	const handleRegister = (e) => {
		e.preventDefault();

		if (
			name === '' ||
			email === '' ||
			password === '' ||
			confirmPassword === ''
		) {
			alert('Please fill in all fields');
			return;
		}

		if (password !== confirmPassword) {
			alert('Passwords do not match');
			return;
		}

		alert("Registration successful!")

		setName("")
		setEmail("")
		setPassword("")
		setConfirmPassword("")
	};

	return (
		<div className="register-page-container">
			<div className="register-card">
			<h2 className="register-heading">Create Account</h2>
			<form className="register-form" onSubmit={handleRegister}>
				<input className="register-input"
					type="text"
					placeholder="Enter your full name"
					value={name}
					onChange={(e) => setName(e.target.value)}
				/>
				<input className="register-input"
					type="email"
					placeholder="Enter your email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
				<input className="register-input"
					type="password"
					placeholder="Enter your password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
				/>
				<input className="register-input"
					type="password"
					placeholder="Confirm your password"
					value={confirmPassword}
					onChange={(e) => setConfirmPassword(e.target.value)}
				/>
				<button className="register-button" type="submit">Create Account</button>
				</form>
				</div>
		</div>
	);
};

export default RegisterPage;
