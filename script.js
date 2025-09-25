document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    
    // Tworzenie obiektu z danymi zamówienia
    const orderData = {
        name: name,
        email: email,
        address: address,
        bookTitle: 'Nie sposó b przejść obojętnie obok tej książki',
        price: '97,00 zł + 11,99 zł wysyłki'
    };
    
    // Wysyłanie danych zamówienia na backend (symulacja)
    fetch('/send-order', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Resetowanie formularza
            document.getElementById('orderForm').reset();
            
            // Wyświetlenie komunikatu
            alert('Dziękujemy za zamówienie! Wkrótce skontaktujemy się z Tobą w celu potwierdzenia.');
        } else {
            alert('Wystąpił błąd podczas przetwarzania zamówienia. Proszę spróbować ponownie.');
        }
    })
    .catch(error => {
        console.error('Błąd:', error);
        alert('Wystąpił błąd podczas przetwarzania zamówienia. Proszę spróbować ponownie.');
    });
});
