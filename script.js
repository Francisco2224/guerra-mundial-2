document.getElementById('checkBtn').addEventListener('click', function() {
    const statusElement = document.getElementById('status');
    statusElement.textContent = 'En línea y sincronizado';
    statusElement.className = 'status-online';
});