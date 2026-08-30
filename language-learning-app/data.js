// Dati delle lezioni e esercizi per Tedesco e Portoghese

const lessonsData = {
    tedesco: [
        {
            id: 1,
            title: "Lezione 1: I Saluti",
            level: "base",
            content: `
                <h2>I Saluti in Tedesco</h2>
                <p>Impara i saluti fondamentali in tedesco:</p>
                <ul>
                    <li><strong>Guten Morgen</strong> - Buongiorno (mattina)</li>
                    <li><strong>Guten Tag</strong> - Buongiorno/Buon pomeriggio</li>
                    <li><strong>Guten Abend</strong> - Buonasera</li>
                    <li><strong>Gute Nacht</strong> - Buonanotte</li>
                    <li><strong>Auf Wiedersehen</strong> - Arrivederci (formale)</li>
                    <li><strong>Tschüss</strong> - Ciao (informale)</li>
                    <li><strong>Hallo</strong> - Ciao</li>
                </ul>
                <h3>Esempi di conversazione:</h3>
                <p><strong>A:</strong> Guten Morgen! Wie geht es Ihnen?<br>
                <strong>B:</strong> Guten Morgen! Mir geht es gut, danke.</p>
            `,
            vocabulary: [
                { italian: "Buongiorno", target: "Guten Tag" },
                { italian: "Arrivederci", target: "Auf Wiedersehen" },
                { italian: "Ciao", target: "Hallo" },
                { italian: "Buonanotte", target: "Gute Nacht" }
            ]
        },
        {
            id: 2,
            title: "Lezione 2: I Numeri da 1 a 20",
            level: "base",
            content: `
                <h2>I Numeri in Tedesco (1-20)</h2>
                <table style="width:100%; border-collapse: collapse;">
                    <tr><td style="padding:8px; border:1px solid #ddd;">1</td><td style="padding:8px; border:1px solid #ddd;">eins</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">2</td><td style="padding:8px; border:1px solid #ddd;">zwei</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">3</td><td style="padding:8px; border:1px solid #ddd;">drei</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">4</td><td style="padding:8px; border:1px solid #ddd;">vier</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">5</td><td style="padding:8px; border:1px solid #ddd;">fünf</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">6</td><td style="padding:8px; border:1px solid #ddd;">sechs</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">7</td><td style="padding:8px; border:1px solid #ddd;">sieben</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">8</td><td style="padding:8px; border:1px solid #ddd;">acht</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">9</td><td style="padding:8px; border:1px solid #ddd;">neun</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">10</td><td style="padding:8px; border:1px solid #ddd;">zehn</td></tr>
                </table>
            `,
            vocabulary: [
                { italian: "Uno", target: "Eins" },
                { italian: "Due", target: "Zwei" },
                { italian: "Tre", target: "Drei" },
                { italian: "Dieci", target: "Zehn" }
            ]
        },
        {
            id: 3,
            title: "Lezione 3: La Famiglia",
            level: "base",
            content: `
                <h2>La Famiglia in Tedesco</h2>
                <ul>
                    <li><strong>die Mutter</strong> - la madre</li>
                    <li><strong>der Vater</strong> - il padre</li>
                    <li><strong>die Schwester</strong> - la sorella</li>
                    <li><strong>der Bruder</strong> - il fratello</li>
                    <li><strong>die Großmutter / Oma</strong> - la nonna</li>
                    <li><strong>der Großvater / Opa</strong> - il nonno</li>
                    <li><strong>die Tochter</strong> - la figlia</li>
                    <li><strong>der Sohn</strong> - il figlio</li>
                </ul>
            `,
            vocabulary: [
                { italian: "Madre", target: "Mutter" },
                { italian: "Padre", target: "Vater" },
                { italian: "Sorella", target: "Schwester" },
                { italian: "Fratello", target: "Bruder" }
            ]
        },
        {
            id: 4,
            title: "Lezione 4: Grammatica Base - Gli Articoli",
            level: "intermedio",
            content: `
                <h2>Gli Articoli Determinativi in Tedesco</h2>
                <p>In tedesco ci sono tre generi grammaticali:</p>
                <ul>
                    <li><strong>der</strong> - maschile (es: der Mann - l'uomo)</li>
                    <li><strong>die</strong> - femminile (es: die Frau - la donna)</li>
                    <li><strong>das</strong> - neutro (es: das Kind - il bambino)</li>
                    <li><strong>die</strong> - plurale (es: die Kinder - i bambini)</li>
                </ul>
                <h3>I casi principali:</h3>
                <p>Nominativo (soggetto), Accusativo (oggetto diretto), Dativo (oggetto indiretto), Genitivo (possesso)</p>
            `,
            vocabulary: []
        },
        {
            id: 5,
            title: "Lezione 5: Al Ristorante",
            level: "base",
            content: `
                <h2>Al Ristorante in Tedesco</h2>
                <ul>
                    <li><strong>die Speisekarte</strong> - il menu</li>
                    <li><strong>das Wasser</strong> - l'acqua</li>
                    <li><strong>das Bier</strong> - la birra</li>
                    <li><strong>der Wein</strong> - il vino</li>
                    <li><strong>das Essen</strong> - il cibo</li>
                    <li><strong>die Rechnung</strong> - il conto</li>
                </ul>
                <h3>Frasi utili:</h3>
                <p><strong>Ich möchte bestellen.</strong> - Vorrei ordinare.<br>
                <strong>Die Rechnung, bitte.</strong> - Il conto, per favore.</p>
            `,
            vocabulary: [
                { italian: "Menu", target: "Speisekarte" },
                { italian: "Acqua", target: "Wasser" },
                { italian: "Conto", target: "Rechnung" },
                { italian: "Cibo", target: "Essen" }
            ]
        }
    ],
    portoghese: [
        {
            id: 1,
            title: "Lezione 1: I Saluti",
            level: "base",
            content: `
                <h2>I Saluti in Portoghese</h2>
                <p>Impara i saluti fondamentali in portoghese:</p>
                <ul>
                    <li><strong>Bom dia</strong> - Buongiorno (mattina)</li>
                    <li><strong>Boa tarde</strong> - Buon pomeriggio</li>
                    <li><strong>Boa noite</strong> - Buonasera/Buonanotte</li>
                    <li><strong>Olá</strong> - Ciao</li>
                    <li><strong>Tudo bem?</strong> - Tutto bene?</li>
                    <li><strong>Tchau</strong> - Ciao (addio)</li>
                    <li><strong>Até logo</strong> - A presto</li>
                    <li><strong>Por favor</strong> - Per favore</li>
                    <li><strong>Obrigado/a</strong> - Grazie</li>
                </ul>
                <h3>Esempi di conversazione:</h3>
                <p><strong>A:</strong> Olá! Tudo bem?<br>
                <strong>B:</strong> Olá! Tudo bem, obrigado!</p>
            `,
            vocabulary: [
                { italian: "Buongiorno", target: "Bom dia" },
                { italian: "Ciao", target: "Olá" },
                { italian: "Grazie", target: "Obrigado" },
                { italian: "Per favore", target: "Por favor" }
            ]
        },
        {
            id: 2,
            title: "Lezione 2: I Numeri da 1 a 20",
            level: "base",
            content: `
                <h2>I Numeri in Portoghese (1-20)</h2>
                <table style="width:100%; border-collapse: collapse;">
                    <tr><td style="padding:8px; border:1px solid #ddd;">1</td><td style="padding:8px; border:1px solid #ddd;">um/uma</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">2</td><td style="padding:8px; border:1px solid #ddd;">dois/duas</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">3</td><td style="padding:8px; border:1px solid #ddd;">três</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">4</td><td style="padding:8px; border:1px solid #ddd;">quatro</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">5</td><td style="padding:8px; border:1px solid #ddd;">cinco</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">6</td><td style="padding:8px; border:1px solid #ddd;">seis</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">7</td><td style="padding:8px; border:1px solid #ddd;">sete</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">8</td><td style="padding:8px; border:1px solid #ddd;">oito</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">9</td><td style="padding:8px; border:1px solid #ddd;">nove</td></tr>
                    <tr><td style="padding:8px; border:1px solid #ddd;">10</td><td style="padding:8px; border:1px solid #ddd;">dez</td></tr>
                </table>
            `,
            vocabulary: [
                { italian: "Uno", target: "Um" },
                { italian: "Due", target: "Dois" },
                { italian: "Tre", target: "Três" },
                { italian: "Dieci", target: "Dez" }
            ]
        },
        {
            id: 3,
            title: "Lezione 3: La Famiglia",
            level: "base",
            content: `
                <h2>La Famiglia in Portoghese</h2>
                <ul>
                    <li><strong>a mãe</strong> - la madre</li>
                    <li><strong>o pai</strong> - il padre</li>
                    <li><strong>a irmã</strong> - la sorella</li>
                    <li><strong>o irmão</strong> - il fratello</li>
                    <li><strong>a avó</strong> - la nonna</li>
                    <li><strong>o avô</strong> - il nonno</li>
                    <li><strong>a filha</strong> - la figlia</li>
                    <li><strong>o filho</strong> - il figlio</li>
                </ul>
            `,
            vocabulary: [
                { italian: "Madre", target: "Mãe" },
                { italian: "Padre", target: "Pai" },
                { italian: "Sorella", target: "Irmã" },
                { italian: "Fratello", target: "Irmão" }
            ]
        },
        {
            id: 4,
            title: "Lezione 4: Grammatica Base - Verbi Essere e Avere",
            level: "intermedio",
            content: `
                <h2>Verbi Essere (Ser/Estar) e Avere (Ter)</h2>
                <h3>SER (essere permanente):</h3>
                <ul>
                    <li>Eu sou - Io sono</li>
                    <li>Tu és - Tu sei</li>
                    <li>Ele/Ela é - Lui/Lei è</li>
                    <li>Nós somos - Noi siamo</li>
                    <li>Vocês são - Voi siete</li>
                    <li>Eles/Elas são - Loro sono</li>
                </ul>
                <h3>ESTAR (essere temporaneo):</h3>
                <ul>
                    <li>Eu estou - Io sto</li>
                    <li>Tu estás - Tu stai</li>
                    <li>Ele/Ela está - Lui/Lei sta</li>
                </ul>
                <h3>TER (avere):</h3>
                <ul>
                    <li>Eu tenho - Io ho</li>
                    <li>Tu tens - Tu hai</li>
                    <li>Ele/Ela tem - Lui/Lei ha</li>
                </ul>
            `,
            vocabulary: []
        },
        {
            id: 5,
            title: "Lezione 5: Al Ristorante",
            level: "base",
            content: `
                <h2>Al Ristorante in Portoghese</h2>
                <ul>
                    <li><strong>o cardápio</strong> - il menu</li>
                    <li><strong>a água</strong> - l'acqua</li>
                    <li><strong>a cerveja</strong> - la birra</li>
                    <li><strong>o vinho</strong> - il vino</li>
                    <li><strong>a comida</strong> - il cibo</li>
                    <li><strong>a conta</strong> - il conto</li>
                </ul>
                <h3>Frasi utili:</h3>
                <p><strong>Quero pedir.</strong> - Vorrei ordinare.<br>
                <strong>A conta, por favor.</strong> - Il conto, per favore.</p>
            `,
            vocabulary: [
                { italian: "Menu", target: "Cardápio" },
                { italian: "Acqua", target: "Água" },
                { italian: "Conto", target: "Conta" },
                { italian: "Cibo", target: "Comida" }
            ]
        }
    ]
};

// Esercizi
const exercisesData = {
    vocabolario: {
        tedesco: [
            { question: "Come si dice 'Buongiorno' in tedesco?", options: ["Guten Morgen", "Gute Nacht", "Tschüss", "Hallo"], correct: 0 },
            { question: "Qual è il numero 5 in tedesco?", options: ["vier", "sechs", "fünf", "sieben"], correct: 2 },
            { question: "Come si dice 'madre' in tedesco?", options: ["Vater", "Schwester", "Mutter", "Bruder"], correct: 2 },
            { question: "Come si dice 'acqua' in tedesco?", options: ["Bier", "Wein", "Wasser", "Essen"], correct: 2 },
            { question: "Come si dice 'arrivederci' (formale)?", options: ["Tschüss", "Hallo", "Auf Wiedersehen", "Gute Nacht"], correct: 2 }
        ],
        portoghese: [
            { question: "Come si dice 'Buongiorno' in portoghese?", options: ["Boa noite", "Bom dia", "Tchau", "Olá"], correct: 1 },
            { question: "Qual è il numero 3 in portoghese?", options: ["dois", "quatro", "três", "cinco"], correct: 2 },
            { question: "Come si dice 'madre' in portoghese?", options: ["Pai", "Irmão", "Mãe", "Avó"], correct: 2 },
            { question: "Come si dice 'grazie' in portoghese?", options: ["Por favor", "Desculpe", "Sim", "Obrigado"], correct: 3 },
            { question: "Come si dice 'acqua' in portoghese?", options: ["Vinho", "Cerveja", "Água", "Comida"], correct: 2 }
        ]
    },
    grammatica: {
        tedesco: [
            { question: "Quale articolo si usa per i nomi maschili?", options: ["die", "das", "der", "den"], correct: 2 },
            { question: "Completa: ___ Mann (l'uomo)", options: ["Die", "Das", "Der", "Den"], correct: 2 },
            { question: "Qual è il plurale di 'das Kind'?", options: ["die Kind", "die Kinder", "das Kinder", "der Kinder"], correct: 1 }
        ],
        portoghese: [
            { question: "Quale verbo si usa per stati permanenti?", options: ["Estar", "Ter", "Ser", "Ir"], correct: 2 },
            { question: "Completa: Eu ___ brasileiro. (Io sono brasiliano)", options: ["estou", "tenho", "sou", "vou"], correct: 2 },
            { question: "Come si coniuga 'ter' alla prima persona?", options: ["tem", "tens", "tenho", "temos"], correct: 2 }
        ]
    },
    traduzione: {
        tedesco: [
            { italian: "Buongiorno, come stai?", german: "Guten Tag, wie geht es dir?" },
            { italian: "Mi chiamo Marco", german: "Ich heiße Marco" },
            { italian: "Vorrei dell'acqua, per favore", german: "Ich möchte Wasser, bitte" }
        ],
        portoghese: [
            { italian: "Buongiorno, tutto bene?", portuguese: "Bom dia, tudo bem?" },
            { italian: "Mi chiamo Giulia", portuguese: "Me chamo Giulia" },
            { italian: "Vorrei ordinare, per favore", portuguese: "Quero pedir, por favor" }
        ]
    }
};

// Livelli di studio
const studyLevels = {
    base: {
        title: "Livello Base (A1-A2)",
        description: "Perfetto per iniziare da zero",
        topics: ["Alfabeto e pronuncia", "Saluti", "Numeri", "Famiglia", "Cibo"]
    },
    intermedio: {
        title: "Livello Intermedio (B1-B2)",
        description: "Per chi ha già le basi",
        topics: ["Grammatica avanzata", "Conversazioni", "Lavoro", "Viaggi"]
    },
    avanzato: {
        title: "Livello Avanzato (C1-C2)",
        description: "Per raggiungere la fluenza",
        topics: ["Letteratura", "Business", "Traduzioni", "Fluenza nativa"]
    }
};
