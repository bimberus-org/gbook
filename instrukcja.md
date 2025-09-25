# Instrukcja uzyskania danych uwierzytelniających do Gmail API

## Wymagania wstępne
- Konto Google (np. glichocki@gmail.com)

## Krok po kroku

### 1. Przejdź do Google Cloud Console
- Otwórz przeglądarkę i przejdź na stronę: https://console.cloud.google.com/
- Zaloguj się na swoje konto Google

### 2. Utwórz nowy projekt
- W prawym górnym rogu kliknij na rozwijane menu "Select a project"
- Kliknij "New Project"
- Wprowadź nazwę projektu (np. "Gmail API dla ksiazki")
- Kliknij "Create"
- Poczekaj na utworzenie projektu

### 3. Włącz Gmail API
- Po utworzeniu projektu, w lewym panelu bocznym kliknij "APIs & Services" (Ikona z 9 kropkami)
- Wybierz "Library" (Biblioteka API)
- W polu wyszukiwania wpisz "Gmail API"
- Kliknij na "Gmail API" w wynikach wyszukiwania
- Kliknij przycisk "Enable" (Włącz)

### 4. Utwórz poświadczenia OAuth2
- W lewym panelu bocznym kliknij "APIs & Services" (Ikona z 9 kropkami)
- Wybierz "Credentials" (Poświadczenia)
- Kliknij "Create Credentials" (Utwórz poświadczenia)
- Wybierz "OAuth client ID"
- Jeśli wyświetli się komunikat o konfiguracji ekranu zgody OAuth, kliknij "Configure consent screen"
  - Wybierz "External" (Zewnętrzny) jako typ użytkownika
  - Kliknij "Create"
  - Wypełnij "App name" (np. "Gmail API dla ksiazki")
  - W sekcji "Developer contact information" wprowadź swój adres e-mail
  - Kliknij "Save and Continue"
  - Kliknij "Save and Continue" (brak zakresów do dodania)
  - Kliknij "Save and Continue" (brak testowanych użytkowników do dodania)
  - Kliknij "Back to Dashboard"
- Wróć do tworzenia poświadczeń
- W "Application type" wybierz "Web application"
- Wprowadź nazwę (np. "Gmail API dla ksiazki")
- W sekcji "Authorized redirect URIs" dodaj:
  - `https://developers.google.com/oauthplayground`
- Kliknij "Create"
- Skopiuj "Client ID" i "Client Secret" - będą potrzebne później

### 5. Uzyskaj Refresh Token przy użyciu OAuth2 Playground
- Otwórz przeglądarkę i przejdź na stronę: https://developers.google.com/oauthplayground
- W prawym górnym rogu kliknij ikonę zębatki (Settings)
- Zaznacz "Use your own OAuth credentials"
- Wprowadź Client ID i Client Secret z poprzedniego kroku
- W lewym panelu znajdź "Gmail API v1"
- Rozwiń go i zaznacz "https://www.googleapis.com/auth/gmail.send"
- Kliknij "Authorize APIs"
- Zostaniesz przekierowany do Google, aby zatwierdzić dostęp
- Zaloguj się na swoje konto Google (glichocki@gmail.com)
- Przejrzyj uprawnienia i kliknij "Allow" (Zezwól)
- Wróć do OAuth2 Playground
- Kliknij "Exchange authorization code for tokens"
- Skopiuj "Refresh Token" - będzie potrzebny później

### 6. Wprowadź dane do pliku server.js
- Otwórz plik server.js
- Znajdź linie z:
  - `const CLIENT_ID = 'TU_WSTAW_CLIENT_ID';`
 - `const CLIENT_SECRET = 'TU_WSTAW_CLIENT_SECRET';`
  - `const REFRESH_TOKEN = 'TU_WSTAW_REFRESH_TOKEN';`
- Zastąp teksty odpowiednimi wartościami:
  - CLIENT_ID: skopiowany z kroku 4
  - CLIENT_SECRET: skopiowany z kroku 4
  - REFRESH_TOKEN: skopiowany z kroku 5

### 7. Uruchomienie serwera
- Upewnij się, że masz zainstalowane Node.js i npm
- W terminalu przejdź do katalogu z projektem
- Uruchom komendę: `npm install`
- Uruchom komendę: `npm start`
- Serwer powinien działać na porcie 3001

## Uwagi
- Refresh Token jest ważny przez długi czas, ale może wygasnąć w przypadku zmiany hasła lub odwołania dostępu
- W razie problemów, sprawdź w Google Cloud Console, czy projekt i API są aktywne
