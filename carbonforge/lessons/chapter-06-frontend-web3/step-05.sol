// Display all carbon credits

/*
async function loadCredits() {
    const container = document.getElementById('creditsContainer');
    container.innerHTML = '';

    try {
        const count = await contract.methods.getCarbonCreditCount().call();

        for (let i = 0; i < count; i++) {
            const credit = await contract.methods.carbonCredits(i).call();

            const card = document.createElement('div');
            card.className = 'credit-card';
            card.innerHTML = `
                <h3>Credit #${i}</h3>
                <p><strong>Standard:</strong> ${credit.standard}</p>
                <p><strong>Vintage:</strong> ${credit.vintage}</p>
                <p><strong>Tonnage:</strong> ${credit.tonnage} tonnes</p>
                <p><strong>DNA:</strong> ${credit.dna}</p>
            `;
            container.appendChild(card);
        }
    } catch (error) {
        console.error('Error loading credits:', error);
    }
}

// Load on page load
window.addEventListener('load', loadCredits);
*/
