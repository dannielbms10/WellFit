import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { register, login, logout } from './firebaseAuthHelpers';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_CHART = [{semana:'01',peso:78},{semana:'02',peso:76.5},{semana:'03',peso:75},{semana:'04',peso:73.8}];

export default function App(){
  const [page,setPage]=useState('landing');
  const [user,setUser]=useState(null);
  useEffect(()=>{const unsub=onAuthStateChanged(auth,u=>{setUser(u); if(u) setPage('dashboard')}); return ()=>unsub();},[]);
  async function handleLogout(){await logout(); setPage('landing');}
  return (
    <div className='app-root'>
      <header className='hero'>
        <div className='hero-inner'>
          <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>Seu plano, seu jeito: trocas instantâneas, métricas claras e gráficos de evolução — tenha o corpo que você sempre quis.</motion.h1>
          <p className='subtitle'>+12.000 usuários satisfeitos • Resultados em poucas semanas • Validação por nutricionistas</p>
          <div className='cta-row'>
            <button className='btn primary' onClick={()=>setPage('onboarding')}>Comece Agora</button>
            <button className='btn outline' onClick={()=>setPage('how')}>Ver Como Funciona</button>
            <button className='btn outline' onClick={()=>setPage('login')}>Entrar</button>
          </div>
        </div>
      </header>
      {page==='how' && <section className='section container'><h2>Como funciona</h2><p>Preencha seus dados, diga suas preferências e acompanhe a evolução.</p></section>}
      {page==='onboarding' && <section className='section container card'><h2>Monte seu plano</h2><p>Formulário simples aqui.</p><button className='btn primary' onClick={()=>setPage('plans')}>Gerar</button></section>}
      {page==='plans' && <section className='section container'><h2>Planos</h2></section>}
      {page==='login' && <section className='section container card'><h2>Entrar / Criar conta</h2><p>Use o formulário para criar ou entrar (test in Firebase).</p></section>}
      {page==='dashboard' && user && <main className='section container grid-2'><div className='card'><h3>Seu Plano</h3></div><aside className='card'><h3>Evolução</h3><div style={{height:200}}><ResponsiveContainer width='100%' height='100%'><LineChart data={MOCK_CHART}><XAxis dataKey='semana' /><YAxis /><Tooltip /><Line dataKey='peso' stroke='#82ca9d' strokeWidth={3} /></LineChart></ResponsiveContainer></div></aside></main>}
      <footer className='footer'><div className='container'>© 2025 WellFit</div></footer>
    </div>
  )
}
