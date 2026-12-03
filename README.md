# Budget App – Mandatory II

Full-stack budgetapplikation udviklet med Svelte, Node.js, Express og Firebase Firestore.

Denne aflevering fokuserer på authentication og authorization. Projektet indeholder brugerregistrering med bcrypt, login med JWT, beskyttede endpoints, frontend-routing, notifikationer og simuleret e-mailafsendelse med Nodemailer og Ethereal.

## Installation og opstart

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend kører på `http://localhost:8080`.

Backend kræver en `.env`-fil med følgende variabler:

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
JWT_SECRET=
```

`.env` er ikke inkluderet på GitHub af sikkerhedsmæssige årsager. Applikationen er udviklet og testet lokalt med Firebase Firestore.

### Frontend

Åbn en ny terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend kører normalt på `http://localhost:5173`.

## Test med curl

### 1. Registrér en bruger

```bash
curl -i -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456"}'
```

Forventet response ved oprettelse (HTTP 200):

```json
{
  "message": "Brugeren blev oprettet",
  "userId": "<genereret Firestore-ID>"
}
```

Ved registrering sendes en simuleret velkomstmail gennem Nodemailer og Ethereal. Et preview-link vises i backend-terminalen.

Brug en ny e-mailadresse, hvis testbrugeren allerede eksisterer.

### 2. Log ind

```bash
curl -i -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456"}'
```

Forventet response (HTTP 200):

```json
{
  "message": "Login virkede",
  "token": "<JWT>"
}
```

### 3. Adgang uden JWT

```bash
curl -i http://localhost:8080/api/dashboard
```

Forventet response (HTTP 401):

```json
{
  "message": "Du skal være logget ind"
}
```

### 4. Adgang med gyldigt JWT

Erstat `DIT_JWT` med tokenet fra login.

```bash
curl -i http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer DIT_JWT"
```

Forventet response (HTTP 200):

```json
{
  "message": "get /api/dashboard virker",
  "userId": "<brugerens Firestore-ID>"
}
```

### 5. Adgang med ugyldigt JWT

```bash
curl -i http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer ugyldigt-token"
```

Forventet response (HTTP 401):

```json
{
  "message": "Ugyldig token"
}
```

## Frontend

Frontend indeholder:

- Login og logout
- Beskyttet dashboard-route
- JWT opbevaret i `sessionStorage`
- Verifikation af JWT mod backend
- Notifikation ved succesfuldt login

Login findes på `http://localhost:5173/`.

Dashboardet findes på `http://localhost:5173/dashboard` og er foreløbig en placeholder.

Brugerregistrering testes via API'et, da en registreringsformular i frontend ikke er implementeret.

## Simuleret e-mail

Ved registrering anvendes Nodemailer og Ethereal til at simulere en velkomstmail.

E-mailen sendes ikke til en rigtig indbakke. I stedet udskrives et preview-link i backend-terminalen, hvor e-mailen kan ses.

## Bemærkninger

Denne aflevering fokuserer kun på kravene til authentication, authorization, notifikationer og e-mail i Mandatory II.

Projektet er testet lokalt og er endnu ikke deployet.
