import React from 'react';
import { logout } from '../firebaseAuthHelpers';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const MOCK_CHART=[{semana:'01',peso:78},{semana:'02',peso:76.5},{semana:'03',peso:75},{semana:'04',peso:73.8}];
export default function Dashboard(){
  const nav=useNavigate();
  return (<div className='container'>
    <button className='btn outline' onClick={()=>{logout(); nav('/');}}>Sair</button>
    <h2>Seu Plano</h2>
    <div className='card'>
      <p>Aqui ficará seu plano alimentar</p>
    </div>
    <div className='card' style={{marginTop:20}}>
      <h3>Evolução</h3>
      <div style={{height:200}}>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart data={MOCK_CHART}>
            <XAxis dataKey='semana'/><YAxis/><Tooltip/><Line dataKey='peso' stroke='#82ca9d' strokeWidth={3}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>);
}