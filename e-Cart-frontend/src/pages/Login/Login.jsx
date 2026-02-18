import { useNavigate } from 'react-router-dom';
import './Login.css'
import React, {useState} from 'react'
import { login } from '../../service/AuthService';
import toast from 'react-hot-toast';
import { useContext } from 'react';
import { AppContext } from '../../Context/AppContext';


const Login = () => {
    const {setAuthData} = useContext(AppContext);
    const navigate = useNavigate();
    
    const[loading, setLoading] = useState(false);
    const[state, setState] = useState({
        email:'',
        password:'',
    });

    const onChangeHandler = (e) => {
        const value = e.target.value;
        const name = e.target.name;
        setState((data) => ({ ...data, [name]: value }))
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await login(state);
            if (response.status === 200) {
                toast.success('Login successful');
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('role', response.data.role);
                setAuthData(response.data.token, response.data.role);
                navigate('/dashboard');
            }
        } catch (error) {
            console.error(error);
            toast.error('Email and password do not match');
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className='bg-light d-flex align-items-conter justify-content-center vh-100 login-bg'>
        <div className="card shadow-lg w-100" style={{maxWidth:'480px'}}>
            <div className="card-body">
                <div className="text-center">
                    <h1 className="card-title ">Sign In</h1>
                    <p className="card-text text-muted">Sign in below to access your account</p>
                </div>
                <div className="mt-4">
                    <form action="" onSubmit={onSubmitHandler}>
                        <div className="mb-4">
                            <label htmlFor="email" className="form-label text-muted">Email Address</label>
                            <input type="text" id='email'name='email' placeholder='email@example.com' className="form-control" onChange={onChangeHandler} value={state.email}/>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="form-label text-muted">Password</label>
                            <input type="password" id='password'name='password' placeholder='********' className="form-control" onChange={onChangeHandler} value={state.password}/>
                        </div>
                        <div className="d-grid">
                            <button type='submit' className="btn btn-dark btn-large" disabled={loading}>{loading ? "Loading..." : "Sign In1"}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login