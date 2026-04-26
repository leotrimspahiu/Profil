document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('typing-name');
    const nameText = 'Leotrim Spahiu';
    let index = 0;

    function typeWriter() {
        if (index < nameText.length) {
            nameElement.innerHTML += nameText.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    typeWriter();
});