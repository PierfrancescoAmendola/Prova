// Applicazione principale per l'apprendimento linguistico

// Stato dell'applicazione
let currentLanguage = 'tedesco';
let currentExerciseType = null;
let currentExerciseIndex = 0;
let userProgress = {
    tedesco: {
        wordsLearned: 0,
        exercisesCompleted: 0,
        level: 'Principiante',
        progress: 0
    },
    portoghese: {
        wordsLearned: 0,
        exercisesCompleted: 0,
        level: 'Principiante',
        progress: 0
    }
};

// Inizializzazione
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    renderLessons('tedesco');
    setupNavigation();
    updateProgressDisplay();
});

// Navigazione tra le sezioni
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Rimuovi active da tutti i link e le sezioni
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            
            // Aggiungi active al link corrente e alla sezione
            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// Selezione lingua
function selectLanguage(language) {
    currentLanguage = language;
    
    // Aggiorna tab attivi
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === language) {
            btn.classList.add('active');
        }
    });
    
    renderLessons(language);
    
    // Vai alla sezione lezioni
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    document.querySelector('[href="#lezioni"]').classList.add('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('lezioni').classList.add('active');
}

// Renderizza le lezioni
function renderLessons(language) {
    const lessonsList = document.getElementById('lessonsList');
    const lessons = lessonsData[language];
    
    lessonsList.innerHTML = lessons.map(lesson => `
        <div class="lesson-item" onclick="openLesson(${lesson.id})">
            <h4>${lesson.title}</h4>
            <p>Livello: ${lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1)}</p>
        </div>
    `).join('');
}

// Apri lezione
function openLesson(lessonId) {
    const lesson = lessonsData[currentLanguage].find(l => l.id === lessonId);
    if (!lesson) return;
    
    const modal = document.getElementById('lessonModal');
    const content = document.getElementById('lessonContent');
    
    content.innerHTML = `
        <h2>${lesson.title}</h2>
        <div style="margin: 2rem 0;">
            ${lesson.content}
        </div>
        ${lesson.vocabulary && lesson.vocabulary.length > 0 ? `
            <h3>Vocabolario</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                ${lesson.vocabulary.map(vocab => `
                    <div style="background: #f0f0f0; padding: 1rem; border-radius: 8px; text-align: center;">
                        <div style="color: #667eea; font-weight: bold; font-size: 1.2rem;">${vocab.target}</div>
                        <div style="color: #666; margin-top: 0.5rem;">${vocab.italian}</div>
                    </div>
                `).join('')}
            </div>
        ` : ''}
        <button class="btn-primary" style="margin-top: 2rem;" onclick="closeLesson()">Chiudi</button>
    `;
    
    modal.style.display = 'block';
}

// Chiudi lezione
function closeLesson() {
    document.getElementById('lessonModal').style.display = 'none';
}

// Tab delle lezioni
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderLessons(this.dataset.lang);
        currentLanguage = this.dataset.lang;
    });
});

// Avvia livello di studio
function startLevel(level) {
    alert(`Hai selezionato il ${studyLevels[level].title}\n\nArgomenti: ${studyLevels[level].topics.join(', ')}`);
    
    // Vai alla sezione lezioni
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    document.querySelector('[href="#lezioni"]').classList.add('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('lezioni').classList.add('active');
}

// Avvia esercizio
function startExercise(type) {
    currentExerciseType = type;
    currentExerciseIndex = 0;
    
    const exerciseArea = document.getElementById('exerciseArea');
    const exerciseTitle = document.getElementById('exerciseTitle');
    
    exerciseArea.classList.remove('hidden');
    
    const titles = {
        vocabolario: '📝 Esercizi di Vocabolario',
        grammatica: '📚 Esercizi di Grammatica',
        ascolto: '🎧 Esercizi di Ascolto',
        traduzione: '🔄 Esercizi di Traduzione'
    };
    
    exerciseTitle.textContent = titles[type];
    
    renderExercise();
}

// Renderizza esercizio
function renderExercise() {
    const exerciseContent = document.getElementById('exerciseContent');
    const exercises = getExercisesForType();
    
    if (!exercises || exercises.length === 0) {
        exerciseContent.innerHTML = '<p>Nessun esercizio disponibile per questa categoria.</p>';
        return;
    }
    
    const exercise = exercises[currentExerciseIndex];
    const progress = document.getElementById('exerciseProgress');
    progress.textContent = `${currentExerciseIndex + 1}/${exercises.length}`;
    
    if (currentExerciseType === 'traduzione') {
        renderTranslationExercise(exercise, exerciseContent);
    } else {
        renderQuizExercise(exercise, exerciseContent);
    }
}

// Ottieni esercizi per tipo
function getExercisesForType() {
    if (currentExerciseType === 'traduzione') {
        return exercisesData.traduzione[currentLanguage] || [];
    } else {
        return exercisesData[currentExerciseType]?.[currentLanguage] || [];
    }
}

// Renderizza quiz
function renderQuizExercise(exercise, container) {
    container.innerHTML = `
        <div style="font-size: 1.3rem; margin-bottom: 1.5rem;">${exercise.question}</div>
        <div class="quiz-options">
            ${exercise.options.map((option, index) => `
                <div class="quiz-option" onclick="checkAnswer(${index}, this)">${option}</div>
            `).join('')}
        </div>
        <div id="feedback" class="feedback" style="display: none;"></div>
    `;
}

// Renderizza esercizio di traduzione
function renderTranslationExercise(exercise, container) {
    const targetText = currentLanguage === 'tedesco' ? exercise.german : exercise.portuguese;
    
    container.innerHTML = `
        <div style="font-size: 1.3rem; margin-bottom: 1rem;">Traduci in ${currentLanguage === 'tedesco' ? 'tedesco' : 'portoghese'}:</div>
        <div style="font-size: 1.5rem; color: #667eea; margin-bottom: 1.5rem;">${exercise.italian}</div>
        <input type="text" class="exercise-input" id="translationInput" placeholder="Scrivi la traduzione qui...">
        <button class="check-btn" onclick="checkTranslation('${targetText.replace(/'/g, "\\'")}')">Controlla</button>
        <div id="feedback" class="feedback" style="display: none;"></div>
    `;
}

// Controlla risposta quiz
function checkAnswer(selectedIndex, element) {
    const exercises = getExercisesForType();
    const exercise = exercises[currentExerciseIndex];
    const feedback = document.getElementById('feedback');
    
    // Disabilita tutti i click
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    if (selectedIndex === exercise.correct) {
        element.classList.add('correct');
        feedback.textContent = '✅ Corretto!';
        feedback.className = 'feedback correct';
        updateProgress(true);
    } else {
        element.classList.add('incorrect');
        document.querySelectorAll('.quiz-option')[exercise.correct].classList.add('correct');
        feedback.textContent = `❌ Sbagliato. La risposta corretta era: ${exercise.options[exercise.correct]}`;
        feedback.className = 'feedback incorrect';
    }
    
    feedback.style.display = 'block';
}

// Controlla traduzione
function checkTranslation(correctAnswer) {
    const input = document.getElementById('translationInput');
    const feedback = document.getElementById('feedback');
    const userAnswer = input.value.trim().toLowerCase();
    const correct = correctAnswer.toLowerCase();
    
    // Controllo approssimativo (potrebbe essere migliorato)
    const isCorrect = userAnswer === correct || 
                      userAnswer.includes(correct.split(' ')[0]) || 
                      correct.includes(userAnswer);
    
    if (isCorrect && userAnswer.length > 0) {
        feedback.textContent = '✅ Corretto!';
        feedback.className = 'feedback correct';
        updateProgress(true);
    } else {
        feedback.textContent = `❌ Sbagliato. La risposta corretta era: ${correctAnswer}`;
        feedback.className = 'feedback incorrect';
    }
    
    feedback.style.display = 'block';
}

// Esercizio precedente
function prevExercise() {
    if (currentExerciseIndex > 0) {
        currentExerciseIndex--;
        renderExercise();
    }
}

// Esercizio successivo
function nextExercise() {
    const exercises = getExercisesForType();
    if (currentExerciseIndex < exercises.length - 1) {
        currentExerciseIndex++;
        renderExercise();
    } else {
        alert('Hai completato tutti gli esercizi di questa serie! 🎉');
        closeExercise();
    }
}

// Chiudi esercizio
function closeExercise() {
    document.getElementById('exerciseArea').classList.add('hidden');
    currentExerciseType = null;
}

// Aggiorna progresso
function updateProgress(correct = false) {
    if (correct) {
        userProgress[currentLanguage].wordsLearned++;
        userProgress[currentLanguage].exercisesCompleted++;
        
        // Aggiorna livello
        const words = userProgress[currentLanguage].wordsLearned;
        if (words >= 100) {
            userProgress[currentLanguage].level = 'Avanzato';
            userProgress[currentLanguage].progress = 100;
        } else if (words >= 50) {
            userProgress[currentLanguage].level = 'Intermedio';
            userProgress[currentLanguage].progress = 50;
        } else if (words >= 10) {
            userProgress[currentLanguage].level = 'Base';
            userProgress[currentLanguage].progress = 25;
        } else {
            userProgress[currentLanguage].progress = Math.min(words * 2, 20);
        }
        
        saveProgress();
        updateProgressDisplay();
        checkAchievements();
    }
}

// Aggiorna display progresso
function updateProgressDisplay() {
    // Tedesco
    document.getElementById('germanProgress').style.width = userProgress.tedesco.progress + '%';
    document.getElementById('germanLevel').textContent = 'Livello: ' + userProgress.tedesco.level;
    document.getElementById('germanWords').textContent = userProgress.tedesco.wordsLearned;
    document.getElementById('germanExercises').textContent = userProgress.tedesco.exercisesCompleted;
    
    // Portoghese
    document.getElementById('portugueseProgress').style.width = userProgress.portoghese.progress + '%';
    document.getElementById('portugueseLevel').textContent = 'Livello: ' + userProgress.portoghese.level;
    document.getElementById('portugueseWords').textContent = userProgress.portoghese.wordsLearned;
    document.getElementById('portugueseExercises').textContent = userProgress.portoghese.exercisesCompleted;
}

// Salva progresso
function saveProgress() {
    localStorage.setItem('polyglotProgress', JSON.stringify(userProgress));
}

// Carica progresso
function loadProgress() {
    const saved = localStorage.getItem('polyglotProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
}

// Controlla obiettivi
function checkAchievements() {
    const achievements = document.querySelectorAll('.achievement');
    const wordsTotal = userProgress.tedesco.wordsLearned + userProgress.portoghese.wordsLearned;
    
    // Prima parola
    if (wordsTotal >= 1) {
        achievements[0].classList.add('unlocked');
        achievements[0].classList.remove('locked');
    }
    
    // 10 parole
    if (wordsTotal >= 10) {
        achievements[1].classList.add('unlocked');
        achievements[1].classList.remove('locked');
    }
    
    // Primo 100%
    if (userProgress.tedesco.progress >= 100 || userProgress.portoghese.progress >= 100) {
        achievements[2].classList.add('unlocked');
        achievements[2].classList.remove('locked');
    }
}

// Chiudi modal quando si clicca fuori
window.onclick = function(event) {
    const modal = document.getElementById('lessonModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Flashcard interattiva (funzione extra)
function createFlashcard(word, translation) {
    return `
        <div class="flashcard" onclick="this.classList.toggle('flipped')">
            <div class="flashcard-inner">
                <div class="flashcard-front">
                    <div>${word}</div>
                </div>
                <div class="flashcard-back">
                    <div>${translation}</div>
                </div>
            </div>
        </div>
    `;
}

// Console welcome message
console.log('%c🌍 Benvenuto su Polyglot Italia!', 'font-size: 20px; color: #667eea; font-weight: bold;');
console.log('%cImpara Tedesco e Portoghese partendo dall\'Italiano', 'font-size: 14px; color: #666;');
