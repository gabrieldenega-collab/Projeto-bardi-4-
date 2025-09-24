// Dados dos mentores - 12 mentores com informações realistas
const mentorsData = [
    {
        id: 1,
        nome: "Ana Silva",
        areas: ["Front-end", "UX/UI"],
        skills: ["React", "Vue.js", "JavaScript", "CSS", "Figma", "Design Systems"],
        bio: "Desenvolvedora front-end com 8 anos de experiência em React e Vue.js. Especialista em design de interfaces.",
        rating: 4.9,
        disponibilidade: "2ª a 6ª, 19h–21h"
    },
    {
        id: 2,
        nome: "Carlos Santos",
        areas: ["Back-end", "Cloud/DevOps"],
        skills: ["Python", "Django", "AWS", "Docker", "Kubernetes", "PostgreSQL"],
        bio: "Arquiteto de software especializado em microsserviços e cloud computing. 10+ anos construindo sistemas escaláveis.",
        rating: 4.8,
        disponibilidade: "3ª a 5ª, 20h–22h"
    },
    {
        id: 3,
        nome: "Mariana Costa",
        areas: ["Marketing"],
        skills: ["Google Analytics", "Facebook Ads", "Growth Hacking", "A/B Testing", "SEO"],
        bio: "Growth hacker com experiência em startups. Especialista em aquisição de usuários e analytics.",
        rating: 4.7,
        disponibilidade: "3ª e 5ª, 18h–20h"
    },
    {
        id: 4,
        nome: "Roberto Lima",
        areas: ["Dados"],
        skills: ["Python", "R", "TensorFlow", "Pandas", "SQL", "Power BI"],
        bio: "Cientista de dados com PhD em Estatística. Especialista em ML e análise preditiva para negócios.",
        rating: 4.9,
        disponibilidade: "2ª e 4ª, 19h–21h"
    },
    {
        id: 5,
        nome: "Julia Ferreira",
        areas: ["Produto", "UX/UI"],
        skills: ["Product Strategy", "Scrum", "User Research", "Figma", "Analytics", "Roadmapping"],
        bio: "Product Manager com 7 anos liderando produtos digitais. Especialista em metodologias ágeis e user research.",
        rating: 4.8,
        disponibilidade: "3ª e 5ª, 19h30–21h30"
    },
    {
        id: 6,
        nome: "Pedro Oliveira",
        areas: ["Mobile"],
        skills: ["React Native", "Flutter", "iOS", "Android", "Firebase", "Redux"],
        bio: "Desenvolvedor mobile especializado em React Native e Flutter. 6 anos criando apps para iOS e Android.",
        rating: 4.6,
        disponibilidade: "2ª, 4ª e 6ª, 20h–22h"
    },
    {
        id: 7,
        nome: "Camila Rodrigues",
        areas: ["Marketing", "UX/UI"],
        skills: ["Branding", "Content Marketing", "Social Media", "Photoshop", "Illustrator", "Strategy"],
        bio: "Especialista em branding e marketing de conteúdo. 8 anos ajudando empresas a construírem marcas fortes.",
        rating: 4.7,
        disponibilidade: "3ª, 18h–20h e sáb, 9h–11h"
    },
    {
        id: 8,
        nome: "Lucas Almeida",
        areas: ["Back-end"],
        skills: ["Node.js", "TypeScript", "MongoDB", "GraphQL", "REST APIs", "Microservices"],
        bio: "Desenvolvedor back-end especializado em APIs e arquitetura de microsserviços. Expert em Node.js e databases.",
        rating: 4.5,
        disponibilidade: "4ª e 6ª, 19h–21h"
    },
    {
        id: 9,
        nome: "Fernanda Souza",
        areas: ["Dados", "Marketing"],
        skills: ["Power BI", "Tableau", "SQL", "Python", "Excel Avançado", "Data Modeling"],
        bio: "Analista de BI sênior especializada em dashboards e insights de negócio. 9 anos transformando dados em valor.",
        rating: 4.9,
        disponibilidade: "2ª e 4ª, 19h–21h"
    },
    {
        id: 10,
        nome: "Thiago Martins",
        areas: ["Front-end"],
        skills: ["JavaScript", "TypeScript", "React", "Next.js", "Web Performance", "PWA"],
        bio: "Especialista em performance web e otimização. Lead developer focado em Core Web Vitals e UX.",
        rating: 4.7,
        disponibilidade: "3ª e 5ª, 20h–22h"
    },
    {
        id: 11,
        nome: "Beatriz Carvalho",
        areas: ["UX/UI"],
        skills: ["Figma", "Design Systems", "Accessibility", "User Research", "Prototyping", "CSS"],
        bio: "Design Lead especializada em design systems e acessibilidade. 6 anos criando experiências inclusivas.",
        rating: 4.8,
        disponibilidade: "4ª, 18h–20h e sáb, 14h–16h"
    },
    {
        id: 12,
        nome: "Gabriel Nunes",
        areas: ["Cloud/DevOps"],
        skills: ["AWS", "Terraform", "Security", "CI/CD", "Monitoring", "Compliance"],
        bio: "DevOps Engineer especializado em segurança e compliance. Expert em automação e infraestrutura segura.",
        rating: 4.9,
        disponibilidade: "2ª e 5ª, 19h–21h"
    }
];

// Variáveis globais para controle de estado
let filteredMentors = [...mentorsData];

// Elementos do DOM
const areaFilter = document.getElementById('area-filter');
const searchInput = document.getElementById('search-input');
const mentorsGrid = document.getElementById('mentors-grid');
const noResults = document.getElementById('no-results');
const resultsTitle = document.getElementById('results-title');
const modal = document.getElementById('mentor-modal');
const modalBody = document.getElementById('modal-body');
const closeButton = document.querySelector('.close-button');

// Elementos do formulário de agendamento
const bookingModal = document.getElementById('booking-modal');
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');
const closeBookingButton = document.querySelector('.close-booking-button');
const cancelBookingButton = document.getElementById('cancel-booking');
const viewRequestsButton = document.getElementById('view-requests');
const myRequestsSection = document.getElementById('my-requests-section');
const requestsList = document.getElementById('requests-list');
const bookingMentorName = document.getElementById('booking-mentor-name');

// Variáveis de controle do agendamento
let currentBookingMentor = null;
let focusableElements = [];
let firstFocusableElement = null;
let lastFocusableElement = null;

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Inicializa a aplicação - carrega filtros e mentores
 */
function initializeApp() {
    populateAreaFilter();
    displayMentors(mentorsData);
    setupEventListeners();
}

/**
 * Popula o select de áreas dinamicamente baseado nos dados dos mentores
 */
function populateAreaFilter() {
    // Extrai todas as áreas únicas dos mentores
    const allAreas = mentorsData.flatMap(mentor => mentor.areas);
    const uniqueAreas = [...new Set(allAreas)].sort();
    
    // Limpa opções existentes e adiciona "Todas as áreas" como padrão
    areaFilter.innerHTML = '<option value="">Todas as áreas</option>';
    
    // Adiciona cada área como uma opção
    uniqueAreas.forEach(area => {
        const option = document.createElement('option');
        option.value = area;
        option.textContent = area;
        areaFilter.appendChild(option);
    });
}

/**
 * Configura os event listeners para filtros e modal
 */
function setupEventListeners() {
    // Listener para filtro por área - executa a cada mudança no select
    areaFilter.addEventListener('change', applyFilters);
    
    // Listener para busca em tempo real - executa a cada tecla digitada
    searchInput.addEventListener('input', applyFilters);
    
    // Fechar modal
    closeButton.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
        if (e.key === 'Escape' && bookingModal.style.display === 'block') {
            closeBookingModal();
        }
    });
    
    // Event listeners do formulário de agendamento
    setupBookingEventListeners();
    
    // Carrega agendamentos salvos
    loadSavedRequests();
}

/**
 * Aplica os filtros combinados (área + busca) e atualiza a exibição
 */
function applyFilters() {
    const selectedArea = areaFilter.value; // Área selecionada no dropdown
    const searchTerm = searchInput.value.toLowerCase().trim(); // Termo de busca (case-insensitive)
    
    // Filtra mentores aplicando os dois critérios simultaneamente (interseção)
    filteredMentors = mentorsData.filter(mentor => {
        // Critério 1: Filtro por área (se uma área estiver selecionada)
        const matchesArea = !selectedArea || mentor.areas.includes(selectedArea);
        
        // Critério 2: Filtro por busca - verifica nome OU skills (case-insensitive)
        const matchesSearch = !searchTerm || 
            mentor.nome.toLowerCase().includes(searchTerm) ||
            mentor.skills.some(skill => skill.toLowerCase().includes(searchTerm));
        
        // Retorna apenas mentores que atendem AMBOS os critérios
        return matchesArea && matchesSearch;
    });
    
    // Atualiza a renderização com os mentores filtrados
    displayMentors(filteredMentors);
    updateResultsTitle();
}

/**
 * Exibe os mentores na grid - atualiza sem reload da página
 */
function displayMentors(mentors) {
    // Se não há mentores após filtros, mostra mensagem de "não encontrado"
    if (mentors.length === 0) {
        mentorsGrid.style.display = 'none';
        noResults.style.display = 'block';
        // Anuncia para screen readers
        announceToScreenReader('Nenhum mentor encontrado com os filtros aplicados.');
        return;
    }
    
    // Caso contrário, mostra a grid e esconde a mensagem
    mentorsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    // Gera HTML dos cards e insere na grid
    mentorsGrid.innerHTML = mentors.map(mentor => createMentorCard(mentor)).join('');
    
    // Anuncia quantidade para screen readers
    const count = mentors.length;
    announceToScreenReader(`${count} mentor${count !== 1 ? 'es' : ''} encontrado${count !== 1 ? 's' : ''}`);
    
    // Adiciona event listeners aos botões "Ver detalhes"
    const detailButtons = document.querySelectorAll('.details-button');
    detailButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const mentorId = parseInt(e.target.getAttribute('data-mentor-id'));
            showMentorDetails(mentorId);
        });
        
        // Adiciona navegação por teclado
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const mentorId = parseInt(e.target.getAttribute('data-mentor-id'));
                showMentorDetails(mentorId);
            }
        });
    });
}

/**
 * Cria o HTML de um card de mentor
 */
function createMentorCard(mentor) {
    const stars = generateStarsHtml(mentor.rating);
    const areasHtml = mentor.areas.map(area => `<span class="area-tag">${area}</span>`).join('');
    const areasText = mentor.areas.join(', ');
    
    return `
        <div class="mentor-card" role="listitem">
            <h3 class="mentor-name">${mentor.nome}</h3>
            <div class="mentor-areas" aria-label="Áreas de especialidade: ${areasText}">
                ${areasHtml}
            </div>
            <p class="mentor-bio">${mentor.bio}</p>
            <div class="mentor-footer">
                <div class="mentor-rating" aria-label="Avaliação: ${mentor.rating} de 5 estrelas">
                    <span class="stars" aria-hidden="true">${stars}</span>
                    <span class="rating-number">${mentor.rating}</span>
                </div>
                <button 
                    class="details-button" 
                    data-mentor-id="${mentor.id}"
                    aria-label="Ver detalhes de ${mentor.nome}, especialista em ${areasText}"
                >
                    Ver detalhes
                </button>
            </div>
        </div>
    `;
}

/**
 * Gera HTML das estrelas baseado na nota
 */
function generateStarsHtml(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHtml = '';
    
    // Estrelas cheias
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '★';
    }
    
    // Estrela pela metade (se necessário)
    if (hasHalfStar) {
        starsHtml += '☆';
    }
    
    // Estrelas vazias para completar 5
    const remainingStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < remainingStars; i++) {
        starsHtml += '☆';
    }
    
    return starsHtml;
}

/**
 * Atualiza o título da seção baseado nos resultados filtrados
 */
function updateResultsTitle() {
    const count = filteredMentors.length;
    if (count === mentorsData.length) {
        resultsTitle.textContent = 'Nossos Mentores';
    } else {
        resultsTitle.textContent = `${count} mentor${count !== 1 ? 'es' : ''} encontrado${count !== 1 ? 's' : ''}`;
    }
}

/**
 * Exibe os detalhes do mentor no modal
 */
function showMentorDetails(mentorId) {
    const mentor = mentorsData.find(m => m.id === mentorId);
    if (!mentor) return;
    
    const areasHtml = mentor.areas.map(area => `<span class="area-tag">${area}</span>`).join('');
    const skillsList = mentor.skills.join(', ');
    const stars = generateStarsHtml(mentor.rating);
    
    const areasText = mentor.areas.join(', ');
    
    modalBody.innerHTML = `
        <h2 id="modal-title" class="modal-mentor-name">${mentor.nome}</h2>
        <div id="modal-description" class="sr-only">Detalhes completos do mentor ${mentor.nome}, especialista em ${areasText}</div>
        
        <div class="modal-areas" aria-label="Áreas de especialidade: ${areasText}">
            ${areasHtml}
        </div>
        
        <div class="mentor-rating" aria-label="Avaliação: ${mentor.rating} de 5 estrelas">
            <span class="stars" aria-hidden="true">${stars}</span>
            <span class="rating-number">${mentor.rating}/5</span>
        </div>
        
        <div class="modal-bio">
            <h4>Sobre o Mentor</h4>
            <p>${mentor.bio}</p>
        </div>
        
        <div class="modal-skills">
            <h4>Habilidades Principais</h4>
            <p class="skills-list">${skillsList}</p>
        </div>
        
        <div class="modal-availability">
            <h4>Disponibilidade</h4>
            <p class="availability-info">${mentor.disponibilidade}</p>
        </div>
        
        <div class="modal-actions" style="margin-top: 2rem; text-align: center;">
            <button 
                class="btn btn-primary" 
                id="schedule-mentor" 
                data-mentor-id="${mentor.id}"
                aria-label="Agendar mentoria com ${mentor.nome}"
            >
                Agendar Mentoria
            </button>
        </div>
    `;
    
    // Adiciona listener ao botão de agendar
    const scheduleButton = document.getElementById('schedule-mentor');
    if (scheduleButton) {
        scheduleButton.addEventListener('click', () => {
            openBookingForm(mentor);
        });
    }
    
    modal.style.display = 'block';
    
    // Previne scroll do body quando modal está aberto
    document.body.style.overflow = 'hidden';
    
    // Configura trap de foco e foca no primeiro elemento
    setupFocusTrap(modal);
    
    // Anuncia abertura do modal para screen readers
    announceToScreenReader(`Modal aberto: detalhes de ${mentor.nome}`);
}

/**
 * Fecha o modal
 */
function closeModal() {
    modal.style.display = 'none';
    
    // Restaura scroll do body
    document.body.style.overflow = 'auto';
    
    // Remove trap de foco
    removeFocusTrap();
    
    // Anuncia fechamento para screen readers
    announceToScreenReader('Modal fechado');
}

/**
 * Configura os event listeners do formulário de agendamento
 */
function setupBookingEventListeners() {
    // Fechar modal de agendamento
    closeBookingButton.addEventListener('click', closeBookingModal);
    cancelBookingButton.addEventListener('click', closeBookingModal);
    
    // Clique fora do modal
    bookingModal.addEventListener('click', function(e) {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });
    
    // Submit do formulário
    bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Botão "Ver Meus Pedidos"
    viewRequestsButton.addEventListener('click', function() {
        closeBookingModal();
        showMyRequests();
    });
    
    // Configura data mínima (hoje)
    const dateInput = document.getElementById('booking-date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Navegação por teclado no modal
    modal.addEventListener('keydown', handleModalKeyNavigation);
    bookingModal.addEventListener('keydown', handleModalKeyNavigation);
    
    // Limpa erros em tempo real
    setupRealTimeValidation();
}

/**
 * Abre o formulário de agendamento para um mentor
 */
function openBookingForm(mentor) {
    currentBookingMentor = mentor;
    bookingMentorName.textContent = `Agendar Mentoria com ${mentor.nome}`;
    
    // Limpa o formulário e mensagens de erro
    bookingForm.reset();
    clearValidationErrors();
    
    // Esconde mensagem de sucesso e mostra formulário
    bookingSuccess.style.display = 'none';
    bookingForm.style.display = 'block';
    
    // Fecha modal do mentor e abre modal de agendamento
    closeModal();
    bookingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Configura trap de foco e foca no primeiro campo
    setupFocusTrap(bookingModal);
    
    // Anuncia abertura do modal para screen readers
    announceToScreenReader(`Modal de agendamento aberto para ${mentor.nome}`);
}

/**
 * Fecha o modal de agendamento
 */
function closeBookingModal() {
    bookingModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentBookingMentor = null;
    
    // Remove trap de foco
    removeFocusTrap();
    
    // Anuncia fechamento para screen readers
    announceToScreenReader('Modal de agendamento fechado');
}

/**
 * Manipula o envio do formulário de agendamento
 */
function handleBookingSubmit(e) {
    e.preventDefault();
    
    // Limpa erros anteriores
    clearValidationErrors();
    
    // Coleta dados do formulário
    const formData = {
        studentName: document.getElementById('student-name').value.trim(),
        studentEmail: document.getElementById('student-email').value.trim(),
        date: document.getElementById('booking-date').value,
        time: document.getElementById('booking-time').value,
        reason: document.getElementById('booking-reason').value.trim(),
        mentorId: currentBookingMentor.id,
        mentorName: currentBookingMentor.nome,
        timestamp: new Date().toISOString()
    };
    
    // Valida dados
    if (validateBookingForm(formData)) {
        // Salva no localStorage
        saveBookingRequest(formData);
        
        // Mostra mensagem de sucesso
        bookingForm.style.display = 'none';
        bookingSuccess.style.display = 'block';
        
        // Atualiza lista de pedidos
        loadSavedRequests();
    }
}

/**
 * Valida os dados do formulário
 */
function validateBookingForm(data) {
    let isValid = true;
    
    // Valida nome
    if (!data.studentName) {
        showValidationError('student-name-error', 'Nome é obrigatório');
        isValid = false;
    }
    
    // Valida email
    if (!data.studentEmail) {
        showValidationError('student-email-error', 'E-mail é obrigatório');
        isValid = false;
    } else if (!isValidEmail(data.studentEmail)) {
        showValidationError('student-email-error', 'E-mail inválido');
        isValid = false;
    }
    
    // Valida data
    if (!data.date) {
        showValidationError('booking-date-error', 'Data é obrigatória');
        isValid = false;
    } else {
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showValidationError('booking-date-error', 'Data deve ser hoje ou no futuro');
            isValid = false;
        }
    }
    
    // Valida hora
    if (!data.time) {
        showValidationError('booking-time-error', 'Hora é obrigatória');
        isValid = false;
    }
    
    // Valida motivo
    if (!data.reason) {
        showValidationError('booking-reason-error', 'Motivo é obrigatório');
        isValid = false;
    } else if (data.reason.length < 10) {
        showValidationError('booking-reason-error', 'Motivo deve ter pelo menos 10 caracteres');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Valida formato de email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Mostra erro de validação
 */
function showValidationError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const inputId = elementId.replace('-error', '');
    const inputElement = document.getElementById(inputId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    if (inputElement) {
        inputElement.setAttribute('aria-invalid', 'true');
        inputElement.focus();
    }
}

/**
 * Limpa todas as mensagens de erro
 */
function clearValidationErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
    
    // Remove atributos aria-invalid
    const inputs = document.querySelectorAll('#booking-form input, #booking-form textarea');
    inputs.forEach(input => {
        input.setAttribute('aria-invalid', 'false');
    });
}

/**
 * Salva pedido de agendamento no localStorage
 */
function saveBookingRequest(data) {
    let requests = JSON.parse(localStorage.getItem('mentorBookings') || '[]');
    requests.push(data);
    localStorage.setItem('mentorBookings', JSON.stringify(requests));
}

/**
 * Carrega pedidos salvos e atualiza a exibição
 */
function loadSavedRequests() {
    const requests = JSON.parse(localStorage.getItem('mentorBookings') || '[]');
    
    if (requests.length > 0) {
        displayRequests(requests);
    } else {
        myRequestsSection.style.display = 'none';
    }
}

/**
 * Exibe a seção "Meus Pedidos"
 */
function showMyRequests() {
    loadSavedRequests();
    if (myRequestsSection.style.display === 'none') {
        myRequestsSection.style.display = 'block';
        myRequestsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Exibe lista de pedidos
 */
function displayRequests(requests) {
    if (requests.length === 0) {
        myRequestsSection.style.display = 'none';
        return;
    }
    
    myRequestsSection.style.display = 'block';
    
    requestsList.innerHTML = requests.map((request, index) => {
        const date = new Date(request.timestamp);
        const formattedDate = date.toLocaleDateString('pt-BR');
        const formattedTime = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="request-card" role="listitem" aria-label="Pedido ${index + 1} de ${requests.length}">
                <div class="request-info">
                    <h4>Mentoria com ${request.mentorName}</h4>
                    <p><strong>Data/Hora:</strong> ${request.date} às ${request.time}</p>
                    <p><strong>Motivo:</strong> ${request.reason}</p>
                </div>
                <div class="request-meta">
                    <p>Solicitado em<br>${formattedDate} às ${formattedTime}</p>
                </div>
            </div>
        `;
    }).join('');
    
    // Anuncia quantidade para screen readers
    announceToScreenReader(`${requests.length} pedido${requests.length !== 1 ? 's' : ''} de agendamento encontrado${requests.length !== 1 ? 's' : ''}`);
}

/**
 * Configura trap de foco para modais
 */
function setupFocusTrap(modalElement) {
    // Encontra todos os elementos focáveis dentro do modal
    focusableElements = modalElement.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;
    
    firstFocusableElement = focusableElements[0];
    lastFocusableElement = focusableElements[focusableElements.length - 1];
    
    // Foca no primeiro elemento
    setTimeout(() => {
        firstFocusableElement.focus();
    }, 100);
}

/**
 * Remove trap de foco
 */
function removeFocusTrap() {
    focusableElements = [];
    firstFocusableElement = null;
    lastFocusableElement = null;
}

/**
 * Manipula navegação por teclado nos modais
 */
function handleModalKeyNavigation(e) {
    if (e.key === 'Tab') {
        // Se for Shift+Tab e estiver no primeiro elemento, vai para o último
        if (e.shiftKey && document.activeElement === firstFocusableElement) {
            e.preventDefault();
            lastFocusableElement.focus();
        }
        // Se for Tab e estiver no último elemento, vai para o primeiro
        else if (!e.shiftKey && document.activeElement === lastFocusableElement) {
            e.preventDefault();
            firstFocusableElement.focus();
        }
    }
}

/**
 * Anuncia mensagens para screen readers
 */
function announceToScreenReader(message) {
    // Cria elemento temporário para anunciar
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    // Remove após anunciar
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

/**
 * Configura validação em tempo real
 */
function setupRealTimeValidation() {
    const inputs = document.querySelectorAll('#booking-form input, #booking-form textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateSingleField(this);
        });
        
        input.addEventListener('input', function() {
            // Limpa erro se havia um
            if (this.getAttribute('aria-invalid') === 'true') {
                clearSingleFieldError(this);
            }
        });
    });
}

/**
 * Valida um campo individual
 */
function validateSingleField(field) {
    const errorElementId = field.id + '-error';
    const value = field.value.trim();
    
    // Limpa erro anterior
    clearSingleFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
        showValidationError(errorElementId, 'Este campo é obrigatório');
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showValidationError(errorElementId, 'E-mail inválido');
        return false;
    }
    
    if (field.type === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showValidationError(errorElementId, 'Data deve ser hoje ou no futuro');
            return false;
        }
    }
    
    if (field.id === 'booking-reason' && value && value.length < 10) {
        showValidationError(errorElementId, 'Motivo deve ter pelo menos 10 caracteres');
        return false;
    }
    
    return true;
}

/**
 * Limpa erro de um campo específico
 */
function clearSingleFieldError(field) {
    const errorElementId = field.id + '-error';
    const errorElement = document.getElementById(errorElementId);
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    field.setAttribute('aria-invalid', 'false');
}