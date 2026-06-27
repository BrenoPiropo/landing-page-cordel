import React, { useState } from 'react';
import './globals.css'; 

import logoCordel from './assets/logo_cordel.jpg'; 
import imagemHistoria from './assets/memorial-de-e1747782698543.png'; 
import fotoAlmachio from './assets/Almachio Diniz.jpeg'; 

export default function App() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    documento: '',
    motivo: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Solicitação processada com sucesso para o item: ${formData.documento}`);
    setFormData({ nome: '', email: '', documento: '', motivo: '' });
  };

  return (
    <div className="app-container">
      
      {/* HEADER */}
      <header className="header-cordel">
        <div className="logo-container">
          <img src={logoCordel} alt="Logo Oficial Cordel Jurídico" />
        </div>
        <nav className="nav-cordel">
          <a href="#apresentacao" className="nav-link">Apresentação</a>
          <a href="#historia" className="nav-link">História Digital</a>
          <a href="#arquivo" className="nav-link">Arquivo Almachio</a>
          <a href="#solicitacao" className="nav-btn">Pedir Acesso</a>
        </nav>
      </header>

      {/* SEÇÃO A: APRESENTAÇÃO */}
      <section id="apresentacao" className="section-apresentacao">
        <h1 className="titulo-principal">Direito em Versos e História</h1>
        <p className="texto-apresentacao">
          Uma iniciativa dedicada à convergência entre a riqueza cultural da literatura de cordel e a salvaguarda metódica da memória jurídica documental brasileira.
        </p>
        <div className="poesia-container">
          <div className="poesia-cordel">
            "No folheto do destino,<br />
            A história vem rimar,<br />
            O direito e a memória,<br />
            Para o povo consultar."
          </div>
        </div>
      </section>

      <div className="divisor-transicao"></div>

      {/* SEÇÃO B: HISTÓRIA DIGITAL */}
      <section id="historia" className="section-conteudo">
        <div className="grid-conteudo">
          <div>
            <h2 className="titulo-secao">História Digital do Direito</h2>
            <p className="texto-secao">
              A evolução das normas institucionais analisada sob a ótica das humanidades digitais. Este módulo promove a conversão física e catalogação metódica de documentos processuais, expandindo as fronteiras da pesquisa histórica acadêmica.
            </p>
          </div>
          <div className="container-imagem borda-cordel">
            <img src={imagemHistoria} alt="Acervo Memorial de História Digital" />
          </div>
        </div>
      </section>

      <div className="divisor-transicao"></div>

      {/* SEÇÃO C: ARQUIVO ALMACHIO DINIZ */}
      <section id="arquivo" className="section-conteudo">
        <div className="grid-conteudo">
          <div className="container-imagem borda-cordel">
            <img src={fotoAlmachio} alt="Retrato histórico de Almachio Diniz" />
          </div>
          <div>
            <h2 className="titulo-secao">Arquivo Almachio Diniz</h2>
            <p className="texto-secao">
              Espaço de preservação focado na produção intelectual e jurídica de Almachio Diniz. O acervo reúne registros biográficos, decisões de impacto e manuscritos raros que contextualizam a atuação desse pensador na interface jurídica nacional.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO D: FORMULÁRIO DE ACESSO */}
      <section id="solicitacao" className="section-solicitacao">
        <div className="formulario-card">
          <h2 className="titulo-secao">Requerimento de Acesso</h2>
          <p className="sub-formulario">Preencha a ficha oficial abaixo para solicitar permissão de análise ou cópias digitais do acervo documental restrito.</p>
          
          <form onSubmit={handleSubmit} className="form-cordel">
            <div className="form-grupo">
              <label htmlFor="nome">Nome Completo</label>
              <input 
                id="nome"
                type="text" 
                name="nome" 
                value={formData.nome} 
                onChange={handleInputChange} 
                required 
                autoComplete="off"
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="email">E-mail </label>
              <input 
                id="email"
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                required 
                autoComplete="off"
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="documento">Documento Solicitado / Código do Acervo</label>
              <input 
                id="documento"
                type="text" 
                name="documento" 
                placeholder="Ex: Manuscrito Específico ou Autos Judiciais de Ano X" 
                value={formData.documento} 
                onChange={handleInputChange} 
                required 
                autoComplete="off"
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="motivo">Justificativa de Pesquisa Acadêmica</label>
              <textarea 
                id="motivo"
                name="motivo" 
                rows="5" 
                placeholder="Descreva detalhadamente o escopo científico ou prático de sua consulta..."
                value={formData.motivo} 
                onChange={handleInputChange} 
                required 
              />
            </div>

            <button type="submit" className="btn-enviar">
              Protocolar Solicitação
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-cordel">
        <p>© 2026 Projeto Cordel Jurídico - Arquivo Almachio Diniz. Desenvolvido para salvaguarda e difusão histórica.</p>
      </footer>

    </div>
  );
}