// Lesson manifest and data loader
const Lessons = {
    manifest: null,

    async loadManifest() {
        const response = await fetch('lessons/manifest.json');
        this.manifest = await response.json();
        return this.manifest;
    },

    async loadLesson(chapterId, stepName) {
        const [mdResponse, solResponse, checkResponse] = await Promise.all([
            fetch(`lessons/${chapterId}/${stepName}.md`),
            fetch(`lessons/${chapterId}/${stepName}.sol`),
            fetch(`lessons/${chapterId}/${stepName}.check.json`)
        ]);

        const md = await mdResponse.text();
        const sol = await solResponse.text();
        const check = await checkResponse.json();

        return { md, sol, check };
    }
};
