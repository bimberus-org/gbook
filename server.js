const express = require('express');
const { google } = require('googleapis');
const path = require('path');
const fs = require('fs');

const app = express();

// Ustawienie middleware do parsowania JSON
app.use(express.json());

// Ustawienie ścieżki do plików statycznych
app.use(express.static(path.join(__dirname, '/')));

// Konfiguracja Google Mail API z użyciem Service Account
// Aby skonfigurować wysyłanie e-maili, należy:
// 1. Utworzyć projekt w Google Cloud Console
// 2. Włączyć Gmail API dla projektu
// 3. Utworzyć Service Account
// 4. Pobrać plik JSON z kluczem serwisowym
// 5. Udzielić uprawnień do konta glichocki@gmail.com dla Service Account
// 6. Wprowadzić poniżej ścieżkę do pliku JSON z kluczem serwisowym

const SERVICE_ACCOUNT_FILE = 'service-account-key.json';
const SCOPES = ['https://www.googleapis.com/auth/gmail.send'];
const USER_EMAIL = 'glichocki@gmail.com'; // Konto, z którego będą wysyłane e-maile

// Wczytanie danych Service Account
const serviceAccount = JSON.parse(fs.readFileSync(SERVICE_ACCOUNT_FILE, 'utf8'));

// Konfiguracja autoryzacji
const auth = new google.auth.JWT(
    serviceAccount.client_email,
    null,
    serviceAccount.private_key,
    SCOPES
);

// Ustawienie subject na konto użytkownika
auth.subject = USER_EMAIL;

async function sendMail(orderData) {
    try {
        const mailOptions = {
            from: 'glichocki@gmail.com',
            to: 'alichocka.zolla@gmail.com',
            subject: `Nowe zamówienie książki: ${orderData.bookTitle}`,
            text: `
                Nowe zamówienie książki:
                
                Imię i nazwisko: ${orderData.name}
                E-mail: ${orderData.email}
                Adres do wysyłki: ${orderData.address}
                Tytuł książki: ${orderData.bookTitle}
                Cena: ${orderData.price}
            `
        };

        const gmail = google.gmail({ version: 'v1', auth: auth });
        const result = await gmail.users.messages.send({
            userId: 'me',
            requestBody: {
                raw: Buffer.from(
                    `To: ${mailOptions.to}\r\n` +
                    `From: ${mailOptions.from}\r\n` +
                    `Subject: ${mailOptions.subject}\r\n\r\n` +
                    `${mailOptions.text}`
                ).toString('base64')
            }
        });

        return result;
    } catch (error) {
        console.error('Błąd podczas wysyłania e-maila:', error);
        throw error;
    }
}

// Endpoint do wysyłania zamówień
app.post('/send-order', async (req, res) => {
    const { name, email, address, bookTitle, price } = req.body;

    // Opcjonalnie: walidacja danych
    if (!name || !email || !address) {
        return res.status(400).json({ success: false, message: 'Wszystkie pola są wymagane.' });
    }

    // Opcjonalnie: zapis zamówienia do bazy danych
    console.log('Nowe zamówienie:', { name, email, address, bookTitle, price });

    try {
        // Wysłanie e-maila przez Google Mail API
        await sendMail({ name, email, address, bookTitle, price });
        res.json({ success: true, message: 'Zamówienie zostało wysłane pomyślnie.' });
    } catch (error) {
        console.error('Błąd podczas wysyłania e-maila:', error);
        res.status(500).json({ success: false, message: 'Wystąpił błąd podczas wysyłania zamówienia.' });
    }
});

// Obsługa strony głównej
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Uruchomienie serwera
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});
