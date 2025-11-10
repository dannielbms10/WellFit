import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function Landing(){
  const nav = useNavigate();
  return (
    <div className='app-root'>
      <header className='hero'>
        <h1>Seu plano, seu jeito: trocas instantâneas, métricas claras e gráficos de evolução — tenha o corpo que você sempre quis.</h1>
        <button className='btn primary' onClick={()=>nav('/onboarding')}>Comece Agora</button>
        <button className='btn outline' onClick={()=>nav('/login')}>Entrar</button>
      </header>
    </div>
  );
}