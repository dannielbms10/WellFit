import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function Onboarding(){
  const nav = useNavigate();
  const [peso,setPeso]=useState(''); const [altura,setAltura]=useState(''); const [idade,setIdade]=useState(''); const [naoCome,setNaoCome]=useState('');
  return (<div className='container card'>
    <h2>Monte seu plano</h2>
    <input placeholder='Peso (kg)' value={peso} onChange={e=>setPeso(e.target.value)}/>
    <input placeholder='Altura (cm)' value={altura} onChange={e=>setAltura(e.target.value)}/>
    <input placeholder='Idade' value={idade} onChange={e=>setIdade(e.target.value)}/>
    <input placeholder='O que você não abre mão de comer?' value={naoCome} onChange={e=>setNaoCome(e.target.value)}/>
    <button className='btn primary' onClick={()=>nav('/dashboard')}>Gerar Plano</button>
  </div>);
}