/**
 * Discord Podcast Studio - Y2K Edition Main JavaScript
 * Early 2000s Aesthetic with Lime Green, Black, Dark Purple, and Red
 */

const API_BASE_URL = "/api";
let currentSession = null;

// ==================== INITIALIZATION ====================

document.addEventListener("DOMContentLoaded", () => {
    console.log("🎙️ WELCOME TO PODCAST STUDIO Y2K EDITION 🎙️");
    initializeApp();
    addY2KEffects();
});

// ==================== Y2K VISUAL EFFECTS ====================

function addY2KEffects() {
    // Add glitch effect on scroll
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                applyGlitchEffect();
                ticking = false;
            });
            ticking = true;
        }
    });

    // Add random neon glow effect to buttons on hover
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.filter = `drop-shadow(0 0 ${Math.random() * 10 + 15}px currentColor)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.filter = 'drop-shadow(0 0 10px currentColor)';
        });
    });

    // Add cursor effect
    addCursorEffect();
}

function applyGlitchEffect() {
    // Random glitch on scroll
    if (Math.random() > 0.95) {
        const cards = document.querySelectorAll('.card');
        const randomCard = cards[Math.floor(Math.random() * cards.length)];
        if (randomCard) {
            randomCard.style.animation = 'none';
            setTimeout(() => {
                randomCard.style.animation = '';
            }, 50);
        }
    }
}

function addCursorEffect() {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #00FF00;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 10px #00FF00;
        display: none;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = (e.clientX - 10) + 'px';
        cursor.style.top = (e.clientY - 10) + 'px';
        cursor.style.display = 'block';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.display = 'none';
    });
}

// ==================== APP INITIALIZATION ====================

function initializeApp() {
    showAuthSection();
    setupEventListeners();
}

function setupEventListeners() {
    // Auth
    const discordLoginBtn = document.getElementById("discord-login-btn");
    if (discordLoginBtn) {
        discordLoginBtn.addEventListener("click", loginWithDiscord);
    }

    // Recording Controls
    const stopBtn = document.getElementById("stop-recording-btn");
    if (stopBtn) {
        stopBtn.addEventListener("click", stopRecording);
    }

    // Podcast Form
    const podcastForm = document.getElementById("podcast-form");
    if (podcastForm) {
        podcastForm.addEventListener("submit", handlePodcastCreation);
    }
}

// ==================== AUTHENTICATION ====================

function loginWithDiscord() {
    try {
        showNotification("🚀 Launching Discord authorization...", "info");
        console.log("Discord login clicked");
        // In production, redirect to Discord OAuth URL
        alert("Discord login will be implemented with your credentials");
    } catch (error) {
        console.error("Login failed:", error);
        showNotification("❌ Login failed: " + error.message, "error");
    }
}

// ==================== DASHBOARD ====================

function showDashboard() {
    document.getElementById("auth-section").classList.add("hidden");
    document.getElementById("dashboard-section").classList.remove("hidden");
}

function showAuthSection() {
    document.getElementById("auth-section").classList.remove("hidden");
    document.getElementById("dashboard-section").classList.add("hidden");
}

// ==================== PODCAST CREATION ====================

async function handlePodcastCreation(e) {
    e.preventDefault();
    
    const title = document.getElementById("podcast-title").value;
    
    if (!title) {
        showNotification("⚠️ Please enter a podcast title", "warning");
        return;
    }

    try {
        showNotification("🚀 Creating podcast session...", "info");
        
        currentSession = {
            id: Date.now().toString(),
            title: title,
            startedAt: new Date()
        };

        showNotification("✅ Session created! Starting recording...", "success");
        showRecordingSection();
        updateRecordingStats();
        
        // Update stats every second
        setInterval(updateRecordingStats, 1000);
    } catch (error) {
        console.error("Failed to create podcast:", error);
        showNotification("❌ Failed to create session", "error");
    }
}

// ==================== RECORDING ====================

function showRecordingSection() {
    document.getElementById("dashboard-section").classList.add("hidden");
    document.getElementById("recording-section").classList.remove("hidden");
}

function stopRecording() {
    try {
        showNotification("⏹️ Stopping recording...", "info");
        
        // Stop recording
        showNotification("✅ Recording saved! Processing...", "success");
        
        // Show scene editor
        setTimeout(() => {
            showSceneEditor();
        }, 1000);
    } catch (error) {
        console.error("Failed to stop recording:", error);
        showNotification("❌ Failed to stop recording", "error");
    }
}

function updateRecordingStats() {
    if (!currentSession) return;
    
    // Calculate duration
    const duration = Math.floor((new Date() - currentSession.startedAt) / 1000);
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    const seconds = duration % 60;
    
    const durationStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const durationEl = document.getElementById("stat-duration");
    if (durationEl) {
        durationEl.textContent = durationStr;
    }
}

// ==================== SCENE EDITOR ====================

function showSceneEditor() {
    document.getElementById("recording-section").classList.add("hidden");
    document.getElementById("scene-editor-section").classList.remove("hidden");
}

// ==================== UTILITIES ====================

function showNotification(message, type = "info") {
    console.log(`[${type.toUpperCase()}] ${message}`);
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: linear-gradient(135deg, rgba(26, 0, 51, 0.95), rgba(0, 0, 0, 0.95));
        border: 2px solid ${
            type === "success" ? "#00FF00" :
            type === "error" ? "#FF0000" :
            type === "warning" ? "#FFFF00" :
            "#00FFFF"
        };
        color: ${
            type === "success" ? "#00FF00" :
            type === "error" ? "#FF0000" :
            type === "warning" ? "#FFFF00" :
            "#00FFFF"
        };
        padding: 1.5rem;
        border-radius: 8px;
        font-size: 1rem;
        z-index: 10000;
        box-shadow: 0 0 30px ${
            type === "success" ? "#00FF00" :
            type === "error" ? "#FF0000" :
            type === "warning" ? "#FFFF00" :
            "#00FFFF"
        };
        animation: notif-slide 0.3s ease;
        font-family: 'Courier New', monospace;
        max-width: 400px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'notif-fade 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes notif-slide {
        from {
            transform: translateX(500px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes notif-fade {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
            transform: translateX(500px);
        }
    }
`;
document.head.appendChild(style);

console.log("🎙️ PODCAST STUDIO Y2K LOADED SUCCESSFULLY 🎙️");