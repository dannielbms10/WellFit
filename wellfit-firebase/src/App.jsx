import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import { auth } from "./firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { register, login, logout } from "./firebaseAuthHelpers";

const MOCK_CHART = [
  { semana: "01", peso: 78 },
  { semana: "02", peso: 76.5 },
  { semana: "03", peso: 75 },
  { semana: "04", peso: 73.8 }
];

function Hero({ onStart, onHow }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          Seu plano, seu jeito: trocas instantâneas, métricas claras e gráficos de evolução — tenha o corpo que você sempre quis.
        </motion.h1>
        <p className="subtitle">+12.000 usuários satisfeitos • Resultados em poucas semanas • Validação por nutricionistas</p>
        <div className="cta-row">
          <button className="btn primary" onClick={onStart}>Comece Agora</button>
          <button className="btn outline" onClick={onHow}>Ver Como Funciona</button>
        </div>
      </div>
    </header>
  );
}

function How({ onStart }) {
  return (
    <section className="section container">
      <h2>Como funciona</h2>
      <div className="how-grid">
        <div className="how-card"><strong>1.</strong> Preencha seus dados (peso em kg, altura em cm, idade em anos).</div>
        <div className="how-card"><strong>2.</strong> Diga o que você não abre mão de comer — o sistema adapta o plano.</div>
        <div className="how-card"><strong>3.</strong> Veja seu plano e gráficos; troque alimentos em 1 clique.</div>
      </div>
      <div style={{textAlign:'center', marginTop:20}}>
        <button className="btn primary" onClick={onStart}>Quero testar</button>
      </div>
    </section>
  );
}

function Onboarding({ onGenerated }) {
  const [form, setForm] = useState({
    peso: "", altura: "", idade: "", genero: "", objetivo: "", atividade: "", preferencia: "", alimento: ""
  });
  function handleChange(e){ setForm({...form,[e.target.name]: e.target.value}); }
  return (
    <section className="section container card">
      <h2>Monte seu plano personalizado</h2>
      <div className="form-grid">
        <input name="peso" value={form.peso} onChange={handleChange} placeholder="Peso (kg) — ex.: 75" />
        <input name="altura" value={form.altura} onChange={handleChange} placeholder="Altura (cm) — ex.: 178" />
        <input name="idade" value={form.idade} onChange={handleChange} placeholder="Idade (anos) — ex.: 28" />
        <input name="genero" value={form.genero} onChange={handleChange} placeholder="Gênero (opcional)" />
        <input name="objetivo" value={form.objetivo} onChange={handleChange} placeholder="Objetivo (emagrecer, ganhar massa...)" />
        <input name="atividade" value={form.atividade} onChange={handleChange} placeholder="Nível de atividade (leve, moderado...)" />
        <input name="preferencia" value={form.preferencia} onChange={handleChange} placeholder="Preferência alimentar (tradicional, vegana...)" />
        <input name="alimento" value={form.alimento} onChange={handleChange} placeholder="O que você não abre mão de comer? (ex.: chocolate, pão)" />
      </div>

      <div className="form-actions">
        <button className="btn outline" onClick={() => window.scrollTo(0,0)}>Voltar</button>
        <button className="btn primary" onClick={() => onGenerated(form)}>Gerar meu plano inteligente</button>
      </div>
    </section>
  );
}

function Auth({ mode, onCancel }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    try {
      setLoading(true);
      const user = await register(email, password, { displayName: email.split('@')[0] });
      alert('Registrado com sucesso!');
    } catch (err) {
      alert('Erro: ' + err.message);
    } finally { setLoading(false); }
  }

  async function handleLogin() {
    try {
      setLoading(true);
      await login(email, password);
      alert('Login efetuado!');
    } catch (err) {
      alert('Erro: ' + err.message);
    } finally { setLoading(false); }
  }

  return (
    <section className="section container card">
      <h2>{mode === 'register' ? 'Criar conta' : 'Entrar'}</h2>
      <div className="form-grid">
        <input placeholder="E-mail" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Senha" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      </div>
      <div className="form-actions">
        <button className="btn outline" onClick={onCancel}>Cancelar</button>
        {mode === 'register' ?
          <button className="btn primary" onClick={handleRegister} disabled={loading}>Criar conta</button> :
          <button className="btn primary" onClick={handleLogin} disabled={loading}>Entrar</button>
        }
      </div>
    </section>
  );
}

function Plans({ onChoose }) {
  return (
    <section className="section container">
      <h2 className="text-center">Escolha seu plano e comece hoje</h2>
      <div className="plans-grid">
        <div className="plan-card">
          <h3>Free</h3>
          <p className="muted">Plano inicial — teste grátis</p>
          <div className="plan-price">R$0 / mês</div>
          <ul className="benefits"><li>Plano inicial gratuito</li><li>Acesso limitado a trocas</li></ul>
          <button className="btn outline" onClick={()=>onChoose('free')}>Começar grátis</button>
        </div>
        <div className="plan-card featured">
          <div className="ribbon">Mais popular</div>
          <h3>Premium</h3>
          <p className="muted">Nosso plano mais popular</p>
          <div className="plan-price">R$39 / mês</div>
          <ul className="benefits">
            <li>Trocas de alimentos ilimitadas</li><li>Gráficos de evolução</li><li>Dicas diárias</li>
          </ul>
          <button className="btn primary" onClick={()=>onChoose('premium')}>Assinar agora</button>
        </div>
        <div className="plan-card">
          <h3>Pro+</h3>
          <p className="muted">Acompanhamento avançado</p>
          <div className="plan-price">R$79 / mês</div>
          <ul className="benefits"><li>Tudo do Premium</li><li>Chat com nutricionista</li></ul>
          <button className="btn outline" onClick={()=>onChoose('pro')}>Assinar Pro+</button>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ user, onLogout }) {
  return (
    <main className="section container grid-2">
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h3>Seu Plano — visão rápida</h3>
          <div>
            <button className="btn small outline" onClick={onLogout}>Sair</button>
          </div>
        </div>
        <div className="kpis">
          <div className="kpi"><div className="kpi-label">TMB</div><div className="kpi-value">1700 kcal</div></div>
          <div className="kpi"><div className="kpi-label">Meta diária</div><div className="kpi-value">1400 kcal</div></div>
          <div className="kpi"><div className="kpi-label">Proteína</div><div className="kpi-value">110 g</div></div>
        </div>
        <h4 style={{marginTop:16}}>Plano de refeições (exemplo)</h4>
        <div className="meals">
          <div className="meal-card"><div><strong>Café da manhã</strong></div><div className="muted">Ovos mexidos — 2 un — 156 kcal</div></div>
        </div>
      </div>

      <aside className="card">
        <h3>Evolução</h3>
        <div style={{height:220}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_CHART}>
              <XAxis dataKey="semana" stroke="#8884d8" />
              <YAxis stroke="#8884d8" />
              <Tooltip />
              <Line type="monotone" dataKey="peso" stroke="#82ca9d" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{marginTop:16}}>
          <h4>Planos</h4>
          <div className="plans">
            <div className="plan-card"><div className="plan-head"><strong>Free</strong><span className="muted">Teste</span></div><div className="plan-price">R$0 / mês</div></div>
            <div className="plan-card featured"><div className="plan-head"><strong>Premium</strong></div><div className="plan-price">R$39 / mês</div></div>
          </div>
        </div>
      </aside>
    </main>
  );
}

export default function App(){ 
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u=>{
      setUser(u);
      if(u) setPage('dashboard');
    });
    return ()=>unsub();
  },[]);

  async function handleLogout(){
    await logout();
    setPage('landing');
  }

  return (
    <div className="app-root">
      <Hero onStart={()=>setPage('onboarding')} onHow={()=>setPage('how')} />
      {page==='how' && <How onStart={()=>setPage('onboarding')} />}
      {page==='onboarding' && <Onboarding onGenerated={(f)=>{ console.log('generated',f); setPage('plans'); }} />}
      {page==='plans' && <Plans onChoose={(p)=>{ if(!user) setPage('login'); else alert('Plano: '+p); }} />}
      {page==='login' && <Auth mode='login' onCancel={()=>setPage('landing')} />}
      {page==='register' && <Auth mode='register' onCancel={()=>setPage('landing')} />}
      {page==='dashboard' && user && <Dashboard user={user} onLogout={handleLogout} />}

      <footer className="footer"><div className="container">© 2025 WellFit</div></footer>
    </div>
  );
}
