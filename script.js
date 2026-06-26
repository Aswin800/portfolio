// script.js - Portfolio Redesign Interactions

// 1. Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference in localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  htmlElement.classList.add('dark');
  if (themeToggle) themeToggle.textContent = '☀️';
} else {
  htmlElement.classList.remove('dark');
  if (themeToggle) themeToggle.textContent = '🌙';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    if (htmlElement.classList.contains('dark')) {
      htmlElement.classList.remove('dark');
      themeToggle.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    } else {
      htmlElement.classList.add('dark');
      themeToggle.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    }
  });
}


// 2. Typewriter Effect
const roles = ["Full-Stack Developer", "MERN Stack Developer", "Computer Science Student"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterText = document.getElementById('typewriter-text');

function type() {
  if (!typewriterText) return;
  
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typewriterText.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterText.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = 80;
  if (isDeleting) {
    typeSpeed /= 2;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 2000; // Pause at the end of typing
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 400; // Pause before typing the next word
  }

  setTimeout(type, typeSpeed);
}


// 3. Copy Email Functionality with fallback for non-secure / headless browser contexts
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyEmailBtnText = document.getElementById('copyEmailBtnText');

function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  } else {
    return new Promise((resolve, reject) => {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          resolve();
        } else {
          reject(new Error('Fallback copy command failed'));
        }
      } catch (err) {
        reject(err);
      }
    });
  }
}

if (copyEmailBtn && copyEmailBtnText) {
  copyEmailBtn.addEventListener('click', () => {
    const email = 'aswinkumar170909@gmail.com';
    copyTextToClipboard(email).then(() => {
      copyEmailBtnText.textContent = 'Copied!';
      copyEmailBtn.style.backgroundColor = 'transparent';
      copyEmailBtn.style.color = 'var(--text-color)';
      
      setTimeout(() => {
        copyEmailBtnText.textContent = 'Copy email';
        copyEmailBtn.style.backgroundColor = 'var(--text-color)';
        copyEmailBtn.style.color = 'var(--bg-color)';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy email: ', err);
    });
  });
}


// 4. Antigravity AI Chatbot Functionality
const chatBubble = document.getElementById('chatBubble');
const chatWindow = document.getElementById('chatWindow');
const chatCloseBtn = document.getElementById('chatCloseBtn');
const chatMessages = document.getElementById('chatMessages');
const chatSuggestions = document.getElementById('chatSuggestions');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

let chatInitialized = false;

// Predefined dialogue responses
const responses = {
  welcome: "Hello! I am <strong>Antigravity AI</strong>, Aswin's pair programmer and virtual assistant. How can I help you learn more about him today?",
  
  skills: "Aswin is a MERN Stack Developer. His core capabilities include:<br>" +
          "• <strong>Languages:</strong> Java, JavaScript (ES6+), HTML5, CSS3<br>" +
          "• <strong>Frontend:</strong> React.js, Responsive UI Design, Vanilla CSS3, DOM manipulation<br>" +
          "• <strong>Backend & Databases:</strong> Node.js, Express.js, MongoDB, RESTful APIs<br>" +
          "• <strong>Tools:</strong> Git & GitHub, VS Code, Vercel, Netlify<br><br>" +
          "Would you like to check out his verified certificates?",
  
  certificates: "Aswin has verified certifications (links to drive logs):<br>" +
                "• <a href='https://drive.google.com/file/d/1bzNw05kTwBsIBi9kJmS3Vsatc5nUupYs/view?usp=drive_link' target='_blank'>JavaScript Certificate</a><br>" +
                "• <a href='https://drive.google.com/file/d/1YhrZiS7pVvvW0UEHcpinz-oZULMQ7P-d/view?usp=drive_link' target='_blank'>HTML Certificate</a><br>" +
                "• <a href='https://drive.google.com/file/d/1xGN4D2Ge1bqBZGbBJyWS6xkclJzxhVOW/view?usp=drive_link' target='_blank'>CSS Certificate</a>",
  
  projects: "Aswin has built some impressive web applications:<br><br>" +
            "1. <strong>FitFusion:</strong> A solo MERN fitness ecosystem with nutritional tracking (3,800+ foods), personalized workout plans, and glassmorphism interface.<br>" +
            "2. <strong>TN Weather App:</strong> Real-time weather update client utilizing OpenWeather API covering all Tamil Nadu districts.<br>" +
            "3. <strong>Smart Bus Tracking System:</strong> A team tracking solution with ETA coordinates and live student boarding pipeline (under active dev).<br><br>" +
            "Which project would you like details on?",
            
  fitfusion: "<strong>FitFusion Details:</strong><br>" +
             "• <strong>Tech Stack:</strong> React.js, Node.js, Express.js, MongoDB, CSS Grid/Flexbox.<br>" +
             "• <strong>Features:</strong> Nutrition tracking logs, workout modules, and visual dashboard analytics.<br>" +
             "• <a href='https://lnkd.in/gMYNRCxB' target='_blank'>View GitHub Code</a> | <a href='https://lnkd.in/gEbqN6fc' target='_blank'>Open Live Demo</a>",
             
  weather: "<strong>Tamil Nadu Weather App Details:</strong><br>" +
           "• <strong>Tech Stack:</strong> HTML5, CSS3, Vanilla JavaScript, OpenWeather API.<br>" +
           "• <strong>Features:</strong> District searches, dynamic weather icons, responsive screens, and custom background state transitions.<br>" +
           "• <a href='https://lnkd.in/gRRjfBQx' target='_blank'>View GitHub Code</a> | <a href='https://lnkd.in/ghrAgp_h' target='_blank'>Open Live Demo</a>",
           
  bustrack: "<strong>Smart Bus Tracking System Details:</strong><br>" +
            "• <strong>Tech Stack:</strong> React.js, Node.js, MongoDB, WebSockets, Location Services.<br>" +
            "• <strong>Features:</strong> Unifies bus coordinates, student boarding schedules, ETA indicators, destination logs, and instant notifications.<br>" +
            "• <em>Status: Currently Under Active Development (Team Project).</em>",

  experience: "Aswin has practical industrial and hackathon experience:<br><br>" +
              "• <strong>White and Box Pvt Ltd (Bengaluru):</strong> Full Stack Developer Intern (Ongoing, June - July 2026). Working on MERN APIs and dashboards.<br>" +
              "• <strong>Reccsar Pvt Limited:</strong> Full Stack Developer Intern (July - August 2025). Designed API endpoints and optimized Git pipelines.<br>" +
              "• <strong>HACKFORGE '26 (SRMIST):</strong> Hackathon competitor. Shipped a full-stack MVP within a tight 24-hour sprint.",
  
  contact: "You can reach out to Aswin through the following channels:<br>" +
           "• <strong>Email:</strong> <a href='mailto:aswinkumar170909@gmail.com'>aswinkumar170909@gmail.com</a><br>" +
           "• <strong>LinkedIn:</strong> <a href='https://www.linkedin.com/in/aswinkumar1701' target='_blank'>linkedin.com/in/aswinkumar1701</a><br>" +
           "• <strong>GitHub:</strong> <a href='https://github.com/Aswin800' target='_blank'>github.com/Aswin800</a><br><br>" +
           "Feel free to drop him a message. He is currently looking for exciting opportunities!",
           
  antigravity: "I am <strong>Antigravity AI</strong>, Aswin's virtual coding partner! Aswin programmed me to represent him, answer questions about his skills, and help visitors navigate his portfolio interface.",
  
  fallback: "I didn't quite catch that. Try asking about his <strong>skills</strong>, <strong>projects</strong>, <strong>experience</strong>, or how to <strong>contact</strong> him! You can also use the suggestion chips below."
};

// Toggle Chat Window
if (chatBubble && chatWindow) {
  chatBubble.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active') && !chatInitialized) {
      initializeChat();
    }
  });
}

if (chatCloseBtn && chatWindow) {
  chatCloseBtn.addEventListener('click', () => {
    chatWindow.classList.remove('active');
  });
}

// Initialize Chat with Welcome Message
function initializeChat() {
  chatInitialized = true;
  showTypingIndicator();
  setTimeout(() => {
    removeTypingIndicator();
    appendMessage(responses.welcome, 'bot');
    showSuggestions(['Tell me about Aswin\'s skills', 'Show me his projects', 'Get contact info']);
  }, 1000);
}

// Append Message to Log (Secures User input against XSS)
function appendMessage(text, sender) {
  if (!chatMessages) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg ${sender}`;
  if (sender === 'user') {
    msgDiv.textContent = text; // Safe text escaping
  } else {
    msgDiv.innerHTML = text; // Allowed for formatted bot responses
  }
  chatMessages.appendChild(msgDiv);
  scrollToBottom();
}

// Scroll to bottom of chat
function scrollToBottom() {
  if (chatMessages) {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

// Show Typing Indicator
function showTypingIndicator() {
  if (!chatMessages) return;
  removeTypingIndicator(); // avoid duplicates
  const indicator = document.createElement('div');
  indicator.id = 'typingIndicator';
  indicator.className = 'typing-indicator';
  indicator.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatMessages.appendChild(indicator);
  scrollToBottom();
}

// Remove Typing Indicator
function removeTypingIndicator() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) {
    indicator.remove();
  }
}

// Show Suggestion Chips
function showSuggestions(options) {
  if (!chatSuggestions) return;
  chatSuggestions.innerHTML = '';
  options.forEach(opt => {
    const chip = document.createElement('div');
    chip.className = 'chat-chip';
    chip.textContent = opt;
    chip.addEventListener('click', () => handleSuggestionClick(opt));
    chatSuggestions.appendChild(chip);
  });
}

// Handle Suggestion Click
function handleSuggestionClick(text) {
  appendMessage(text, 'user');
  if (chatSuggestions) chatSuggestions.innerHTML = '';
  showTypingIndicator();
  
  setTimeout(() => {
    removeTypingIndicator();
    processInput(text);
  }, 1200);
}

// Process Input (Match keywords and respond)
function processInput(input) {
  const cleanInput = input.toLowerCase().trim();
  
  if (cleanInput.includes('skill') || cleanInput.includes('capability') || cleanInput.includes('languages') || cleanInput.includes('tech')) {
    appendMessage(responses.skills, 'bot');
    showSuggestions(['View certificates', 'Show me his projects', 'Get contact info']);
  } 
  else if (cleanInput.includes('cert') || cleanInput.includes('credential') || cleanInput.includes('drive')) {
    appendMessage(responses.certificates, 'bot');
    showSuggestions(['Show me his projects', 'View experience', 'Get contact info']);
  }
  else if (cleanInput.includes('project') || cleanInput.includes('work') || cleanInput.includes('portfolio')) {
    appendMessage(responses.projects, 'bot');
    showSuggestions(['Tell me about FitFusion', 'Tell me about TN Weather App', 'Ask about Bus Tracking']);
  }
  else if (cleanInput.includes('fitfusion') || cleanInput.includes('fitness')) {
    appendMessage(responses.fitfusion, 'bot');
    showSuggestions(['Tell me about TN Weather App', 'Ask about Bus Tracking', 'Get contact info']);
  }
  else if (cleanInput.includes('weather') || cleanInput.includes('tn weather')) {
    appendMessage(responses.weather, 'bot');
    showSuggestions(['Tell me about FitFusion', 'Ask about Bus Tracking', 'Get contact info']);
  }
  else if (cleanInput.includes('bus') || cleanInput.includes('tracking') || cleanInput.includes('smart bus')) {
    appendMessage(responses.bustrack, 'bot');
    showSuggestions(['Tell me about FitFusion', 'Tell me about TN Weather App', 'Get contact info']);
  }
  else if (cleanInput.includes('experience') || cleanInput.includes('intern') || cleanInput.includes('hackathon') || cleanInput.includes('work experience')) {
    appendMessage(responses.experience, 'bot');
    showSuggestions(['Show me his projects', 'Tell me about Aswin\'s skills', 'Get contact info']);
  }
  else if (cleanInput.includes('contact') || cleanInput.includes('email') || cleanInput.includes('reach') || cleanInput.includes('hire') || cleanInput.includes('linkedin')) {
    appendMessage(responses.contact, 'bot');
    showSuggestions(['Tell me about Aswin\'s skills', 'Show me his projects', 'What is Antigravity?']);
  }
  else if (cleanInput.includes('antigravity') || cleanInput.includes('gemini') || cleanInput.includes('who are you') || cleanInput.includes('your name')) {
    appendMessage(responses.antigravity, 'bot');
    showSuggestions(['Tell me about Aswin\'s skills', 'Show me his projects', 'Get contact info']);
  }
  else {
    appendMessage(responses.fallback, 'bot');
    showSuggestions(['Tell me about Aswin\'s skills', 'Show me his projects', 'Get contact info']);
  }
}

// Handle Custom User Text Input
function handleCustomInput() {
  if (!chatInput) return;
  const query = chatInput.value.trim();
  if (!query) return;
  
  appendMessage(query, 'user');
  chatInput.value = '';
  if (chatSuggestions) chatSuggestions.innerHTML = '';
  showTypingIndicator();
  
  setTimeout(() => {
    removeTypingIndicator();
    processInput(query);
  }, 1200);
}

if (chatSendBtn) {
  chatSendBtn.addEventListener('click', handleCustomInput);
}

if (chatInput) {
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleCustomInput();
    }
  });
}

// 5. Mobile Menu Toggle Functionality
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle && navMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when navigation links are clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Initialize components on load
document.addEventListener('DOMContentLoaded', () => {
  // Start typewriter effect
  if (typewriterText) {
    setTimeout(type, 800);
  }
});
