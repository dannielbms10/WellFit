import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../firebaseAuthHelpers';
export default function Login(){
  const nav = useNavigate();
  const [email,setEmail]=useState(''); const [pass,setPass]=useState('');
  async function handleLogin(e){e.preventDefault(); await login(email,pass); nav('/dashboard');}
  async function handleRegister(e){e.preventDefault(); await register(email,pass,{}); nav('/dashboard');}
  return (<div className='container card'>
    <h2>Entrar / Criar conta</h2>
    <form onSubmit={handleLogin}><input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)}/><input placeholder='Senha' type='password' value={pass} onChange={e=>setPass(e.target.value)}/><button className='btn primary' type='submit'>Entrar</button></form>
    <button className='btn outline' onClick={handleRegister}>Criar Conta</button>
  </div>);
}