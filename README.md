# Budget App – Mandatory II

Full-stack budgetapplikation udviklet med Svelte, Node.js, Express og MongoDB.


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
JWT_SECRET=
```

`.env` er ikke inkluderet på GitHub. Backend forbinder til en lokal MongoDB-server på `mongodb://localhost:27017` og bruger databasen `budgetapp`.

### Frontend

Åbn en ny terminal:

```bash
cd frontend
npm install
npm run dev
```


Frontend kører på `http://localhost:5173`.

### Backend

Åbn en ny terminal:

```bash
cd backend
npm install
npm run dev
```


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
  "userId": "<bruger-ID fra mongodbs object id>"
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
  "userId": "<brugerens ID>"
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

Jeg har brugt dette link til documentation på node.js https://nodejs.org/docs/latest/api/documentation.html
og dette til JS: https://developer.mozilla.org/en-US/docs/Web/JavaScript
og mongoDB documentationen på https://www.mongodb.com/docs/development/
Svelte documentation: https://svelte.dev/docs/svelte/overview
Jeg har brugt simple.css til styling: https://simplecss.org/
Documentation til socket.io: https://socket.io/docs/v4/middlewares/
Documentation til express: https://expressjs.com/en/5x/api/




