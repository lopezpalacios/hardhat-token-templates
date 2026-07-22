// Code editor and regex check engine — Swiss Style
const Editor = {
    currentCode: '',
    currentCheck: null,

    setCode(code) {
        this.currentCode = code;
        document.getElementById('code-editor').value = code;
    },

    getCode() {
        return document.getElementById('code-editor').value;
    },

    runChecks(code, checkConfig) {
        const results = { passed: true, errors: [], checksRun: 0 };

        const minLines = checkConfig.min_lines || 0;
        const lineCount = code.trim().split('\n').length;
        if (lineCount < minLines) {
            results.passed = false;
            results.errors.push(`Code too short. Minimum ${minLines} lines required (you have ${lineCount}).`);
        }

        for (const pattern of checkConfig.must_match || []) {
            results.checksRun++;
            const regex = new RegExp(pattern, 'm');
            if (!regex.test(code)) {
                results.passed = false;
                results.errors.push(checkConfig.hint || `Missing required pattern`);
                break;
            }
        }

        for (const pattern of checkConfig.must_not_match || []) {
            results.checksRun++;
            const regex = new RegExp(pattern, 'm');
            if (regex.test(code)) {
                results.passed = false;
                results.errors.push(checkConfig.forbidden_hint || `Forbidden pattern found`);
                break;
            }
        }

        return results;
    },

    displayResults(results) {
        const consoleEl = document.getElementById('console-output');
        if (results.passed) {
            consoleEl.innerHTML = `
                <div class="swiss-success">✓ All checks passed</div>
                <div class="swiss-info">Checks validated: ${results.checksRun} regex patterns</div>
            `;
        } else {
            consoleEl.innerHTML = `
                <div class="swiss-error">✗ Validation failed</div>
                ${results.errors.map(e => `<div class="swiss-error-line">→ ${e}</div>`).join('')}
            `;
        }
    },

    showHint(hint) {
        const consoleEl = document.getElementById('console-output');
        consoleEl.innerHTML = `<div class="swiss-hint">Hint: ${hint}</div>`;
    }
};
