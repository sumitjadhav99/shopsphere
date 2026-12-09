import { useState } from 'react';
import '../styles/LoginPage.css';
import { supabase } from '../lib/supabase.js';

const LoginPage = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (email === '' || password === '') {
			alert('Please enter email and password');
			return;
		}

		const { data, error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (error) {
			alert(error.message);
			return;
		}

		setIsLoggedIn(true);
		console.log('Login Successful!', data.user);
	};

	const handleLogout = () => {
		setIsLoggedIn(false);
		setEmail('');
		setPassword('');
	};

	return (
		<div className="login-page-container">
			<div className="login-card">
				{isLoggedIn ? (
					<>
						<h2 className="welcome-heading">Welcome back!</h2>
						<button
							className="logout-button"
							onClick={handleLogout}>
							Logout
						</button>
					</>
				) : (
					<>
						<h2 className="welcome-heading">Welcome to ShopSphere</h2>
						<form
							onSubmit={handleSubmit}
							className="login-form">
							<input
								className="form-input"
								type="email"
								placeholder="Enter your email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
							<input
								className="form-input"
								type="password"
								placeholder="Enter your password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
							/>
							<button
								type="submit"
								className="submit-button">
								Login
							</button>
						</form>
					</>
				)}
			</div>
		</div>
	);
};

export default LoginPage;
