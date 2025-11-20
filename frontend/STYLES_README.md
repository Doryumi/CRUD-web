# Estrutura de Estilos - GeoMatrix

## 📁 Organização dos Arquivos CSS

A aplicação GeoMatrix utiliza uma arquitetura modular de estilos, separando as responsabilidades em diferentes arquivos CSS:

### `src/styles/globals.css`
**Estilos globais e configurações base**
- Variáveis CSS customizadas
- Grid de fundo cyberpunk
- Efeitos glass morphism
- Gradientes de texto
- Scrollbar personalizada
- Animações globais
- Classes utilitárias

### `src/styles/dashboard.css`
**Estilos específicos do Dashboard**
- Container principal do dashboard
- Banner de boas-vindas
- Cards de estatísticas
- Variantes de cores (emerald, cyan, orange, purple)
- Grades responsivas
- Estados de loading

### `src/styles/components.css`
**Componentes reutilizáveis**
- Botões cyberpunk
- Cards glass morphism
- Modais
- Navegação
- Grids de layout
- Estados de hover e foco

### `src/styles/forms.css`
**Formulários e elementos de entrada**
- Inputs e textareas estilizados
- Dropdowns customizados
- Botões de formulário
- Estados de validação
- Barras de pesquisa
- Estados vazios

## 🎨 Sistema de Cores

### Cores Principais
```css
--cyber-primary: #06b6d4 (Cyan)
--cyber-secondary: #8b5cf6 (Purple)
--neon-green: #10b981 (Emerald)
--neon-blue: #3b82f6 (Blue)
--neon-orange: #f97316 (Orange)
```

### Transparências Glass
```css
--glass-bg: rgba(31, 41, 55, 0.6)
--glass-border: rgba(156, 163, 175, 0.3)
```

## 🌟 Classes Principais

### Layout
- `.dashboard-container` - Container principal do dashboard
- `.stats-grid` - Grid responsivo para estatísticas
- `.card-grid` - Grid genérico para cards
- `.quick-actions-grid` - Grid para ações rápidas

### Componentes Visuais
- `.glass-card` - Card com efeito glass morphism
- `.cyber-button` - Botão com estilo cyberpunk
- `.cyber-input` - Input estilizado
- `.cyber-modal` - Modal futurístico

### Estados
- `.loading-pulse` - Animação de carregamento
- `.glow-*` - Efeitos de brilho por cor
- `.gradient-text-*` - Gradientes de texto

### Variantes de Cor
- `.stat-emerald` - Verde esmeralda
- `.stat-cyan` - Azul ciano
- `.stat-orange` - Laranja neon
- `.stat-purple` - Roxo cyberpunk

## 🎭 Efeitos Visuais

### Backdrop Blur
Aplicado em todos os elementos glass morphism:
```css
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
```

### Gradientes
Utilizados em botões, cards e textos:
```css
background: linear-gradient(135deg, color1, color2);
```

### Sombras Coloridas
Efeitos de glow específicos por cor:
```css
box-shadow: 0 20px 25px -5px rgba(color, 0.5);
```

### Animações
- `pulse` - Pulsação suave
- `slideIn` - Entrada deslizante
- `glow` - Brilho alternado
- `float` - Flutuação sutil

## 📱 Responsividade

### Breakpoints
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

### Grids Responsivos
```css
.stats-grid {
  grid-template-columns: 1fr; /* Mobile */
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr); /* Tablet */
  }
}

@media (min-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr); /* Desktop */
  }
}
```

## 🔧 Como Usar

### 1. Importar no index.css
```css
@import './styles/globals.css';
@import './styles/dashboard.css';
@import './styles/components.css';
@import './styles/forms.css';
```

### 2. Aplicar classes nos componentes
```jsx
// Dashboard
<div className="dashboard-container">
  <div className="welcome-banner">
    <h2 className="welcome-title">Título</h2>
  </div>
</div>

// Cards de estatísticas
<div className="stat-card stat-emerald">
  <div className="stat-card-content">
    <p className="stat-title">Título</p>
    <p className="stat-value">Valor</p>
  </div>
</div>

// Formulários
<form className="cyber-form">
  <div className="form-group">
    <label className="form-label">Label</label>
    <input className="form-input" />
  </div>
</form>
```

### 3. Customizar variáveis CSS
```css
:root {
  --cyber-primary: #seu-cyan;
  --neon-green: #seu-verde;
  /* outras variáveis */
}
```

## ⚡ Performance

### Otimizações Aplicadas
- CSS Modules para escopo local
- Vendor prefixes para compatibilidade
- Animações otimizadas com `transform` e `opacity`
- Uso de `backdrop-filter` com fallbacks

### Lazy Loading
Os estilos são carregados de forma modular, permitindo:
- Melhor organização do código
- Facilidade de manutenção
- Reutilização de componentes
- Redução de conflitos de CSS

## 🚀 Extensibilidade

Para adicionar novos estilos:

1. **Novos Componentes**: Adicione em `components.css`
2. **Cores Específicas**: Defina em `globals.css`
3. **Layouts**: Organize em arquivos específicos
4. **Animações**: Centralize em `globals.css`

Esta estrutura mantém o código organizado, reutilizável e fácil de manter!
