# Instrukcja konfiguracji Service Account dla Gmail API (Polski interface)

## Wymagania wstępne
- Konto Google (np. glichocki@gmail.com)

## Krok po kroku

### 1. Przejdź do Google Cloud Console
- Otwórz przeglądarkę i przejdź na stronę: https://console.cloud.google.com/
- Zaloguj się na swoje konto Google

### 2. Wybierz lub utwórz projekt
- W prawym górnym rogu kliknij na rozwijane menu "Wybierz projekt"
- Wybierz istniejący projekt lub utwórz nowy (np. "Gmail API dla ksiazki")

### 3. Włącz Gmail API
- W lewym panelu bocznym kliknij "Interfejsy API i usługi" (Ikona z 9 kropkami)
- Wybierz "Biblioteka interfejsów API"
- W polu wyszukiwania wpisz "Gmail API"
- Kliknij na "Gmail API" w wynikach wyszukiwania
- Kliknij przycisk "Włącz"

### 4. Utwórz konto usługi (Service Account)
- W lewym panelu bocznym kliknij "Interfejsy API i usługi" (Ikona z 9 kropkami)
- Wybierz "Poświadczenia"
- Kliknij "Utwórz poświadczenia"
- Wybierz "Konto usługi"
- Wprowadź nazwę konta (np. "gmail-sender")
- Kliknij "Utwórz i kontynuuj"
- W sekcji "Przyznaj temu kontu usługi dostęp do projektu" (Opcjonalnie) możesz przypisać rolę, np. "Projekt -> Edytor"
- Kliknij "Kontynuuj"
- Kliknij "Gotowe"

### 5. Utwórz klucz serwisowy
- Wróć do listy kont usługi (w "Poświadczenia" -> "Konta usługi")
- Kliknij na utworzone konto (np. "gmail-sender")
- Kliknij "Klucze"
- Kliknij "Dodaj klucz" -> "Utwórz nowy klucz"
- W "Typ klucza" wybierz "JSON"
- Kliknij "Utwórz"
- Pobrany plik zapisz jako "service-account-key.json" w katalogu projektu

### 6. Udziel uprawnień kontu usługi
- Przejdź do swojego konta Gmail (glichocki@gmail.com)
- Otwórz ustawienia konta Google
- Przejdź do "Bezpieczeństwo" -> "Mniej bezpieczne aplikacje" (lub użyj metody delegowania zasięgu domeny)
- W Google Cloud Console:
  - Przejdź do "IAM i administrator" -> "Konta usługi"
  - Kliknij na konto usługi
  - Kliknij "Edytuj" (edytuj)
  - Kliknij "Dodaj kolejny adres e-mail" i wprowadź "glichocki@gmail.com"
  - Wybierz odpowiednie uprawnienia (np. "Twórca tokenów konta usługi")
  - Kliknij "Zapisz"

### 7. Skonfiguruj dostęp do konta użytkownika (Delegowanie zasięgu domeny)
- W Google Cloud Console, na stronie konta usługi:
  - Kliknij "Edytuj" przy koncie usługi
  - Przejdź do zakładki "Klucze"
  - Kliknij "Skonfiguruj delegowanie zasięgu domeny"
  - Wpisz "glichocki@gmail.com" w polu "Identyfikator klienta OAuth 2.0"
  - Kliknij "Zapisz"

### 8. Uruchomienie serwera
- Upewnij się, że masz plik "service-account-key.json" w katalogu projektu
- Upewnij się, że masz zainstalowane Node.js i npm
- W terminalu przejdź do katalogu z projektem
- Uruchom komendę: `npm install`
- Uruchom komendę: `npm start`
- Serwer powinien działać na porcie 3002

## Uwagi
- Konto usługi wymaga specjalnych uprawnień do korzystania z konta użytkownika
- W przypadku konta Gmail, może być konieczne użycie delegowania zasięgu domeny
- Plik "service-account-key.json" zawiera wrażliwe dane - nie udostępniaj go innym
