// Main application — Swiss Style
const App = {
    currentChapter: null,
    currentStep: null,
    currentStepIndex: 0,
    currentLesson: null,
    totalSteps: 0,
    completedSteps: 0,

    async init() {
        await Lessons.loadManifest();
        this.totalSteps = Lessons.manifest.reduce((sum, ch) => sum + ch.steps, 0);
        this.renderChapterNav();
        this.updateProgress();

        document.getElementById('check-btn').addEventListener('click', () => this.checkAnswer());
        document.getElementById('hint-btn').addEventListener('click', () => this.showHint());

        document.getElementById('code-editor').addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.checkAnswer();
            }
        });
    },

    renderChapterNav() {
        const nav = document.getElementById('chapter-nav');
        nav.innerHTML = '';

        Lessons.manifest.forEach((ch, idx) => {
            const btn = document.createElement('button');
            btn.textContent = ch.title;
            btn.className = 'swiss-nav-btn';
            btn.onclick = () => this.loadChapter(ch.id, 0);
            if (idx === 0) btn.classList.add('active');
            nav.appendChild(btn);
        });
    },

    async loadChapter(chapterId, stepIndex) {
        this.currentChapter = chapterId;
        this.currentStepIndex = stepIndex;

        const chapter = Lessons.manifest.find(c => c.id === chapterId);
        const stepName = `step-${String(stepIndex + 1).padStart(2, '0')}`;
        this.currentStep = stepName;

        // Update nav active state
        document.querySelectorAll('.swiss-nav-btn').forEach((btn, idx) => {
            btn.classList.toggle('active', Lessons.manifest[idx].id === chapterId);
        });

        // Update chapter tag
        document.getElementById('chapter-tag').textContent = chapter.title;

        try {
            this.currentLesson = await Lessons.loadLesson(chapterId, stepName);

            document.getElementById('lesson-title').textContent = 
                `Step ${stepIndex + 1} of ${chapter.steps}`;
            document.getElementById('lesson-text').innerHTML = this.markdownToHtml(this.currentLesson.md);

            Editor.setCode(this.currentLesson.sol);
            document.getElementById('filename').textContent = `${stepName}.sol`;

            document.getElementById('console-output').innerHTML = 
                '<div class="swiss-console-empty">Write your code above, then click Check Answer or press Ctrl+Enter.</div>';

        } catch (err) {
            console.error('Failed to load lesson:', err);
            document.getElementById('lesson-text').innerHTML = 
                '<div class="swiss-error">Failed to load lesson. Make sure you're running from a server.</div>';
        }
    },

    checkAnswer() {
        if (!this.currentLesson) return;

        const code = Editor.getCode();
        const results = Editor.runChecks(code, this.currentLesson.check);
        Editor.displayResults(results);

        if (results.passed) {
            this.completedSteps++;
            this.updateProgress();
            setTimeout(() => this.nextStep(), 2000);
        }
    },

    showHint() {
        if (!this.currentLesson) return;
        Editor.showHint(this.currentLesson.check.hint);
    },

    nextStep() {
        const chapter = Lessons.manifest.find(c => c.id === this.currentChapter);
        if (this.currentStepIndex < chapter.steps - 1) {
            this.loadChapter(this.currentChapter, this.currentStepIndex + 1);
        } else {
            const consoleEl = document.getElementById('console-output');
            consoleEl.innerHTML += '<div class="swiss-success" style="margin-top:8px;">🎉 Chapter complete! Select the next chapter above.</div>';
        }
    },

    updateProgress() {
        const pct = Math.round((this.completedSteps / this.totalSteps) * 100);
        document.getElementById('progress-bar').style.width = pct + '%';
    },

    markdownToHtml(md) {
        return md
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^#### (.*$)/gim, '<h4>$1</h4>')
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/^\- (.*$)/gim, '<li>$1</li>')
            .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
            .replace(/\n/g, '<br>');
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
