/**
 * STADIUM CREATOR ENGINE - ENHANCED VERSION
 */

let clubData = {
    name: "NOM DEL CLUB",
    motto: "LEMA DEL CLUB",
    stadium: "ESTADI MUNICIPAL",
    color: "#d4af37",
    colorSecondary: "#000000",
    icon: "⚽",
    history: {},
    kits: { local: "", away: "", alt: "" },
    music: { style: "", lyrics: "", link: "" }
};

const QUESTIONS = [
    { id: 'origin', q: "Qui va fundar el club i per què?" },
    { id: 'rival', q: "Quin és el rival històric i quina és la 'Guerra Sagrada'?" },
    { id: 'mascot', q: "Teniu mascota? Quin significat té?" },
    { id: 'miracle', q: "Cita el 'Miracle del Minut 90' més famós." },
    { id: 'valencia', q: "Quins valors defensa la grada?" },
    { id: 'stadium_nick', q: "Quin és el malnom del vostre estadi?" },
    { id: 'legend', q: "Qui és el jugador/històric amb més pes?" },
    { id: 'tradition', q: "Quina tradició es fa abans de cada partit?" },
    { id: 'future', q: "Quin és el gran somni del club per al 2030?" },
    { id: 'secret', q: "Hi ha algun secret amagat sota la gespa?" }
];

const dom = {
    previewName: document.getElementById('preview-name'),
    previewMotto: document.getElementById('preview-motto'),
    previewLogo: document.getElementById('preview-logo'),
    previewStadium: document.getElementById('preview-stadium'),
    card: document.getElementById('card-display'),
    modal: document.getElementById('press-kit-modal'),
    report: document.getElementById('press-kit-report')
};

// INITIALIZATION
window.onload = () => {
    initHistoryQuestions();
    loadFromStorage();
    updatePreview();
};

function initHistoryQuestions() {
    const container = document.getElementById('hist-questions-container');
    if (!container) return;
    
    QUESTIONS.forEach((q, i) => {
        const div = document.createElement('div');
        div.className = 'q-row';
        div.innerHTML = `
            <label>${i + 1}. ${q.q}</label>
            <textarea placeholder="Escriu aquí..." oninput="updateHistory('${q.id}', this.value)"></textarea>
        `;
        container.appendChild(div);
    });
}

// TAB NAVIGATION
window.switchEditorTab = (tabId, e) => {
    document.querySelectorAll('.e-tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.e-tab-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(`e-tab-${tabId}`).classList.add('active');
    if (e && e.currentTarget) e.currentTarget.classList.add('active');
};

// DATA UPDATES
window.updatePreview = () => {
    clubData.name = document.getElementById('club-name').value || "NOM DEL CLUB";
    clubData.motto = document.getElementById('club-motto').value ? `"${document.getElementById('club-motto').value}"` : '"LEMA DEL CLUB"';
    clubData.stadium = document.getElementById('stadium-name').value || "ESTADI MUNICIPAL";
    clubData.color = document.getElementById('color-primary').value;
    clubData.colorSecondary = document.getElementById('color-secondary').value;

    dom.previewName.innerText = clubData.name;
    dom.previewMotto.innerText = clubData.motto;
    dom.previewLogo.innerText = clubData.icon;
    dom.previewStadium.innerText = clubData.stadium;

    dom.card.style.background = `linear-gradient(135deg, ${clubData.color} 0%, ${clubData.colorSecondary} 100%)`;
    
    // Auto-save
    saveToStorage();
};

window.setIcon = (emoji) => {
    clubData.icon = emoji;
    updatePreview();
};

window.updateHistory = (id, val) => {
    clubData.history[id] = val;
    saveToStorage();
};

// STORAGE
function saveToStorage() {
    // Collecting other fields not in updatePreview
    clubData.kits.local = document.getElementById('kit-local').value;
    clubData.kits.away = document.getElementById('kit-away').value;
    clubData.kits.alt = document.getElementById('kit-alt').value;
    clubData.music.style = document.getElementById('music-style').value;
    clubData.music.lyrics = document.getElementById('music-lyrics').value;
    clubData.music.link = document.getElementById('music-link').value;

    localStorage.setItem('sports_club_project', JSON.stringify(clubData));
}

function loadFromStorage() {
    const saved = localStorage.getItem('sports_club_project');
    if (saved) {
        Object.assign(clubData, JSON.parse(saved));
        
        // Populate inputs
        document.getElementById('club-name').value = clubData.name === "NOM DEL CLUB" ? "" : clubData.name;
        document.getElementById('club-motto').value = clubData.motto.replace(/"/g, "") === "LEMA DEL CLUB" ? "" : clubData.motto.replace(/"/g, "");
        document.getElementById('stadium-name').value = clubData.stadium === "ESTADI MUNICIPAL" ? "" : clubData.stadium;
        document.getElementById('color-primary').value = clubData.color;
        document.getElementById('color-secondary').value = clubData.colorSecondary;
        
        document.getElementById('kit-local').value = clubData.kits.local;
        document.getElementById('kit-away').value = clubData.kits.away;
        document.getElementById('kit-alt').value = clubData.kits.alt;
        
        document.getElementById('music-style').value = clubData.music.style;
        document.getElementById('music-lyrics').value = clubData.music.lyrics;
        document.getElementById('music-link').value = clubData.music.link;

        // Populate history textareas
        setTimeout(() => {
            QUESTIONS.forEach(q => {
                const ta = document.querySelector(`textarea[oninput="updateHistory('${q.id}', this.value)"]`);
                if (ta) ta.value = clubData.history[q.id] || "";
            });
        }, 100);
    }
}

window.generatePressKit = () => {
    const reportHTML = `
        <h1>ACTA DE FUNDACIÓ: ${clubData.name}</h1>

        <div class="report-section">
            <h3>🛡️ IDENTITAT VISUAL</h3>
            <div class="report-grid">
                <div class="report-item"><label>LEMA</label><p>"${clubData.motto}"</p></div>
                <div class="report-item"><label>ESTADI</label><p>${clubData.stadium}</p></div>
                <div class="report-item"><label>ESCUT</label><p style="font-size:3rem">${clubData.icon}</p></div>
                <div class="report-item">
                    <label>COLORS</label>
                    <div style="display:flex; gap:10px; align-items:center">
                        <div style="width:30px;height:30px;background:${clubData.color};border:1px solid #fff;border-radius:3px"></div>
                        <div style="width:30px;height:30px;background:${clubData.colorSecondary};border:1px solid #fff;border-radius:3px"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="report-section">
            <h3>📜 RELAT HISTÒRIC (LORE)</h3>
            ${QUESTIONS.map(q => `
                <div class="report-item">
                    <label>${q.q}</label>
                    <p>${clubData.history[q.id] || '<em style="color:#666">Dada no informada.</em>'}</p>
                </div>
            `).join('')}
        </div>

        <div class="report-section">
            <h3>👕 L'ARMADURA (EQUIPACIONS)</h3>
            <div class="report-grid">
                <div class="report-item"><label>LOCAL</label><p>${clubData.kits.local || "N/A"}</p></div>
                <div class="report-item"><label>VISITANT</label><p>${clubData.kits.away || "N/A"}</p></div>
                <div class="report-item"><label>ALTERNATIVA</label><p>${clubData.kits.alt || "N/A"}</p></div>
            </div>
        </div>

        <div class="report-section">
            <h3>🎵 HIMNE I CÀNTICS</h3>
            <p><strong>ESTIL:</strong> ${clubData.music.style || "N/A"}</p>
            <div class="report-item">
                <label>LLETRA</label>
                <pre style="white-space:pre-wrap;font-family:inherit;margin:6px 0;color:#ddd">${clubData.music.lyrics || "N/A"}</pre>
            </div>
            <p><strong>ENLLAÇ:</strong> ${clubData.music.link
                ? `<a href="${clubData.music.link}" target="_blank" style="color:#d4af37">${clubData.music.link}</a>`
                : '<em style="color:#666">Cap enllaç facilitat.</em>'
            }</p>
        </div>
    `;

    dom.report.innerHTML = reportHTML;
    dom.modal.style.display = 'block';
};

window.closePressKit = () => {
    dom.modal.style.display = 'none';
};
