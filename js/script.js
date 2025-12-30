// DOM Elements
const chatToggle = document.querySelector('.chat-widget-toggle');
const chatWindow = document.querySelector('.chat-window');
const closeChat = document.querySelector('#close-chat');
const chatInput = document.querySelector('#chat-input');
const sendBtn = document.querySelector('#send-btn');
const messagesContainer = document.querySelector('.chat-messages');

// State
let isChatOpen = false;
let apiKey = localStorage.getItem('openai_api_key') || '';

// --- Portfolio Rendering ---

function renderPortfolio() {
    // Render Hero
    document.querySelector('#hero-name').textContent = portfolioData.profile.name;
    document.querySelector('#hero-headline').textContent = portfolioData.profile.headline;
    document.querySelector('#hero-sub').textContent = portfolioData.profile.subHeadline;

    // Render About
    document.querySelector('#about-text').textContent = portfolioData.about.description;

    // Render Education
    const educationContainer = document.querySelector('.education-grid');
    if (educationContainer && portfolioData.education) {
        portfolioData.education.forEach(edu => {
            const eduEl = document.createElement('div');
            eduEl.className = 'education-card card animate-fade-in';
            eduEl.innerHTML = `
                <h3>${edu.school}</h3>
                <p class="edu-degree">${edu.degree}</p>
                <div class="edu-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${edu.period}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${edu.location}</span>
                </div>
            `;
            educationContainer.appendChild(eduEl);
        });
    }

    // Render Skills
    const skillsContainer = document.querySelector('.skills-container');
    for (const [category, skills] of Object.entries(portfolioData.skills)) {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-category card';
        skillCard.innerHTML = `
            <h3>${category}</h3>
            <div class="skill-tags">
                ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        `;
        skillsContainer.appendChild(skillCard);
        // Simple fade in animation delay
        skillCard.style.animationDelay = `${Math.random() * 0.5}s`;
        skillCard.classList.add('animate-fade-in');
    }

    // Render Projects
    const projectsContainer = document.querySelector('.projects-grid');
    portfolioData.projects.forEach(project => {
        const projectEl = document.createElement('div');
        projectEl.className = 'project-card animate-fade-in';
        projectEl.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">
                ${project.techStack.map(t => `<span>#${t}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.demoLink}" target="_blank" class="link-icon">View Demo ↗</a>
                <a href="${project.repoLink}" target="_blank" class="link-icon">GitHub ↗</a>
            </div>
        `;
        projectsContainer.appendChild(projectEl);
    });

    // Render Contact
    const contactContainer = document.querySelector('.social-links');
    const { email, social } = portfolioData.profile;
    contactContainer.innerHTML = `
        <a href="mailto:${email}" title="Email"><i class="fas fa-envelope"></i></a>
        <a href="${social.linkedin}" target="_blank" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
        <a href="${social.github}" target="_blank" title="GitHub"><i class="fab fa-github"></i></a>
        <a href="${social.twitter}" target="_blank" title="Twitter"><i class="fab fa-twitter"></i></a>
    `;
}

// --- Chatbot Logic ---

function toggleChat() {
    isChatOpen = !isChatOpen;
    chatWindow.classList.toggle('open', isChatOpen);
    if (isChatOpen && messagesContainer.children.length === 0) {
        addMessage('bot', `Hi! I'm ${portfolioData.profile.name}'s AI assistant. Ask me anything about their skills, projects, or experience!`);
        checkApiKey();
    }
}

function checkApiKey() {
    if (!apiKey) {
        addMessage('bot', '🔒 To use the AI features, please enter your OpenAI API Key. It will be stored locally in your browser.');
    }
}

function addMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function handleUserMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Handle API Key input
    if (!apiKey && text.startsWith('sk-')) {
        apiKey = text;
        localStorage.setItem('openai_api_key', apiKey);
        chatInput.value = '';
        addMessage('user', 'Converted provided key to secure storage.');
        addMessage('bot', 'API Key saved! You can now ask questions.');
        return;
    }

    if (!apiKey) {
        chatInput.value = '';
        addMessage('user', text);
        addMessage('bot', 'Please provide a valid OpenAI API key starting with "sk-" to proceed.');
        return;
    }

    addMessage('user', text);
    chatInput.value = '';

    // Show typing indicator
    const loadingId = 'loading-' + Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message bot';
    loadingDiv.id = loadingId;
    loadingDiv.textContent = '...';
    messagesContainer.appendChild(loadingDiv);

    try {
        const response = await fetchChatResponse(text);
        document.getElementById(loadingId).remove();
        addMessage('bot', response);
    } catch (error) {
        document.getElementById(loadingId).remove();
        addMessage('bot', 'Error: ' + error.message);
    }
}

async function fetchChatResponse(userQuery) {
    // Construct system prompt
    const systemPrompt = `
        You are an AI assistant for a portfolio website.
        Here is the data about the person you are representing:
        ${JSON.stringify(portfolioData)}
        
        Answer questions based ONLY on this data. Be friendly, professional, and concise.
        If the answer is not in the data, say you don't have that information but invite them to contact via email.
    `;

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userQuery }
            ],
            temperature: 0.7
        })
    });

    const data = await res.json();
    if (data.error) {
        throw new Error(data.error.message);
    }
    return data.choices[0].message.content;
}

// Event Listeners
chatToggle.addEventListener('click', toggleChat);
closeChat.addEventListener('click', toggleChat);
sendBtn.addEventListener('click', handleUserMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserMessage();
});

// Init
document.addEventListener('DOMContentLoaded', renderPortfolio);
