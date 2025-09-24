# 🌟 MentorHub - Plataforma de Mentorias

## 🎯 Visão do Produto e Objetivo do MVP

**MentorHub** é uma plataforma web que conecta profissionais experientes (mentores) com pessoas em busca de orientação e desenvolvimento profissional (mentees). Nossa missão é democratizar o acesso à mentoria de qualidade, facilitando conexões significativas que impulsionam carreiras e transformam trajetórias.

### Objetivo deste MVP
Validar a demanda por uma plataforma de mentoria através de um produto mínimo viável que permita:
- **Descoberta de mentores** qualificados por área de expertise
- **Navegação intuitiva** com filtros e busca em tempo real
- **Visualização detalhada** de perfis de mentores
- **Sistema básico de agendamento** para primeiros contatos

O MVP foca na experiência do mentee (pessoa que busca mentoria) para validar se há interesse e engajamento antes de investir em funcionalidades mais complexas.

---

## ✨ Funcionalidades Entregues nesta Sprint

### 🎯 **Core Features**
✅ **Catálogo de Mentores**: 12 mentores reais com perfis completos  
✅ **Filtro por Área**: Dropdown dinâmico com 9 áreas de especialidade  
✅ **Busca em Tempo Real**: Pesquisa instantânea por nome, habilidades ou áreas  
✅ **Modal de Detalhes**: Popup com biografia, habilidades e disponibilidade  
✅ **Sistema de Agendamento**: Formulário com validação e persistência local  
✅ **"Meus Pedidos"**: Histórico de agendamentos solicitados  

### 🏗️ **Arquitetura e Design**
✅ **Layout Responsivo**: Grid adaptativo (mobile-first) usando CSS Grid  
✅ **Design System**: Paleta consistente com gradientes roxo/azul  
✅ **Estrutura Semântica**: HTML5 com landmarks para navegação  
✅ **Performance**: Zero dependências externas, carregamento rápido  

### ♿ **Acessibilidade (WCAG 2.1 AA)**
✅ **Navegação por Teclado**: Tab, Enter, Esc totalmente funcionais  
✅ **Screen Readers**: Compatível com NVDA, VoiceOver, JAWS  
✅ **Focus Management**: Trap de foco em modais, ordem lógica  
✅ **Validação Acessível**: Mensagens de erro anunciadas em tempo real  
✅ **Contraste**: Mínimo 4.5:1 em todos os elementos  

### 🔄 **Experiência de Uso**
✅ **Filtragem Combinada**: Área + busca textual funcionam simultaneamente  
✅ **Feedback Visual**: Loading states, hover effects, validação em tempo real  
✅ **Persistência**: Agendamentos salvos no localStorage  
✅ **Estados Dinâmicos**: Contadores de resultado, mensagens contextuais  

---

## 🚀 Como Executar (Replit)

### **Método Direto - Interface Replit**
1. **Clique no botão "Run"** no topo da interface Replit
2. **Aguarde** o servidor iniciar (aparecerá "Server running on port 5000")
3. **Clique na aba "Webview"** para ver a aplicação rodando

### **Método Manual - Terminal**
Se preferir usar o terminal:
```bash
# No terminal do Replit, execute:
python -m http.server 5000
```

### **Acesso**
- **URL Local**: `http://localhost:5000` (apenas dentro do Replit)
- **URL Pública**: Será gerada automaticamente pelo Replit e aparecerá na aba "Webview"

⚠️ **Importante**: O projeto roda puramente no frontend (HTML/CSS/JS), sem necessidade de banco de dados ou backend complexo.

---

## 📱 Como Usar - Passo a Passo de Demo

### **1. 🏠 Página Inicial**
- Visualize o **header** com logo e tagline da plataforma
- Observe a **grid de mentores** organizados em cards responsivos
- Note o **contador dinâmico** mostrando quantos mentores estão disponíveis

### **2. 🔍 Explorando Filtros**
**Filtro por Área:**
1. Clique no dropdown **"Selecionar área"**
2. Escolha uma especialidade (ex: "Front-end Development")
3. Veja a grid atualizar instantaneamente
4. Observe o contador de resultados mudar

**Busca Textual:**
1. Digite no campo **"Buscar mentores..."**
2. Teste buscas como: "React", "Python", "Design", nomes específicos
3. Veja a filtragem acontecer em tempo real
4. **Combine filtros**: Use área + busca simultaneamente

### **3. 👤 Visualizando Perfis**
1. Clique em **"Ver detalhes"** em qualquer card de mentor
2. Explore o modal com:
   - Biografia completa
   - Lista de habilidades técnicas
   - Avaliação em estrelas
   - Informações de disponibilidade
3. **Teste navegação por teclado**: Use Tab, Enter e Esc

### **4. 📅 Agendando Mentoria**
1. No modal de detalhes, clique **"Agendar Mentoria"**
2. Preencha o formulário:
   - **Nome**: Seu nome completo
   - **E-mail**: E-mail válido
   - **Data**: Escolha uma data futura
   - **Horário**: Selecione horário preferido
   - **Motivo**: Descreva o que busca (mín. 10 caracteres)
3. **Teste validação**: Deixe campos vazios ou insira dados inválidos
4. Clique **"Confirmar Agendamento"**

### **5. 📋 Visualizando Agendamentos**
1. Após confirmar, clique **"Ver Meus Pedidos"**
2. Visualize seus agendamentos com:
   - Nome do mentor
   - Data/hora solicitada
   - Motivo da mentoria
   - Timestamp da solicitação
3. **Persistência**: Recarregue a página e veja que os dados permanecem

### **6. ♿ Testando Acessibilidade**
**Navegação por Teclado:**
- Use **Tab/Shift+Tab** para navegar
- **Enter** para ativar botões
- **Esc** para fechar modais

**Screen Reader (opcional):**
- Ative NVDA (Windows) ou VoiceOver (Mac)
- Navegue pelos landmarks: header → main → footer
- Teste anúncios de filtros e validação

---

## ⚠️ Limitações e Próximos Passos

### **🔒 Limitações Atuais**
- **Dados Estáticos**: Mentores são mockados, não há integração com banco
- **Agendamento Simulado**: Pedidos salvos apenas no localStorage (dados locais)
- **Sem Autenticação**: Não há login/cadastro de usuários
- **Sem Comunicação**: Não há chat ou sistema de notificações
- **Sem Pagamento**: Não há integração com gateways de pagamento
- **Ambiente Local**: Funciona apenas dentro do Replit/localhost

### **🚀 Roadmap - Próximas Sprints**

#### **Sprint 2 - Autenticação e Persistência**
- [ ] Sistema de login/cadastro (mentores e mentees)
- [ ] Banco de dados real (PostgreSQL/MongoDB)
- [ ] API REST para CRUD de dados
- [ ] Profiles personalizáveis

#### **Sprint 3 - Agendamento Real**
- [ ] Integração com calendário (Google Calendar)
- [ ] Sistema de confirmação por e-mail
- [ ] Notificações push
- [ ] Zona de horários dinâmica

#### **Sprint 4 - Comunicação**
- [ ] Chat em tempo real (WebSocket)
- [ ] Videochamadas integradas (Zoom/Meet)
- [ ] Histórico de conversas
- [ ] Avaliações pós-mentoria

#### **Sprint 5 - Monetização**
- [ ] Sistema de pagamentos (Stripe/PayPal)
- [ ] Planos de assinatura
- [ ] Comissões da plataforma
- [ ] Métricas de ROI

#### **Backlog Futuro**
- Mentoria em grupo
- Cursos e workshops
- Certificações
- Marketplace de conteúdo
- App mobile (React Native)
- IA para matching mentor-mentee

---

## 👥 Equipe

### **Product Owner (PO)**
- **[Nome]** - product.owner@mentorhub.com
- Responsável pela visão do produto e priorização do backlog

### **Scrum Master (SM)**
- **[Nome]** - scrum.master@mentorhub.com  
- Facilitação de cerimônias ágeis e remoção de impedimentos

### **Desenvolvedores**
- **[Nome]** - dev1@mentorhub.com - Frontend Specialist
- **[Nome]** - dev2@mentorhub.com - Full-Stack Developer
- **[Nome]** - dev3@mentorhub.com - UX/UI Designer & Frontend

### **Especialistas**
- **[Nome]** - qa@mentorhub.com - Quality Assurance
- **[Nome]** - devops@mentorhub.com - DevOps Engineer

---

## 📊 Métricas de Sucesso do MVP

### **KPIs de Validação**
- [ ] **Tempo de navegação** > 2 minutos por sessão
- [ ] **Taxa de uso de filtros** > 60% dos usuários
- [ ] **Agendamentos simulados** > 5 por dia de teste
- [ ] **Score de acessibilidade** > 95% (Lighthouse)
- [ ] **Performance** < 2s carregamento inicial

### **Feedback Qualitativo**
- [ ] Usuários conseguem encontrar mentores relevantes facilmente?
- [ ] O processo de agendamento é intuitivo?
- [ ] A interface é profissional e confiável?
- [ ] Há interesse em versão com funcionalidades reais?

---

## 🛠️ Stack Técnica

### **Frontend**
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Grid, Flexbox, variáveis CSS, mobile-first
- **JavaScript ES6+**: Vanilla JS, sem frameworks

### **Infraestrutura**
- **Replit**: Hospedagem e desenvolvimento
- **Python HTTP Server**: Servidor estático local
- **LocalStorage**: Persistência temporária de dados

### **Qualidade**
- **WCAG 2.1 AA**: Compliance de acessibilidade
- **Responsive Design**: Mobile-first, 320px+
- **Performance**: Zero dependências externas

---

## 📞 Contato e Suporte

- **Repositório**: [Link do Replit]
- **Demo Live**: [URL gerada pelo Replit]
- **Documentação**: Este README.md
- **Issues**: Use a seção de comentários do Replit

---

**Desenvolvido com foco em acessibilidade e experiência do usuário** ✨♿  
**Sprint 1 MVP - MentorHub Team**