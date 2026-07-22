// MetaMask integration

/*
async function connectWallet() {
    if (typeof window.ethereum === 'undefined') {
        alert('Please install MetaMask!');
        return;
    }

    try {
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });

        const userAddress = accounts[0];
        document.getElementById('walletAddress').innerText = userAddress;

        // Listen for account changes
        window.ethereum.on('accountsChanged', function(accounts) {
            document.getElementById('walletAddress').innerText = accounts[0];
        });

        // Listen for network changes
        window.ethereum.on('chainChanged', function(chainId) {
            console.log('Network changed:', chainId);
            window.location.reload();
        });

    } catch (error) {
        console.error('User rejected connection:', error);
    }
}

document.getElementById('connectBtn').addEventListener('click', connectWallet);
*/
