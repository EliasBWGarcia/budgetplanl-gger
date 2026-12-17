
# Budgetplanlægger

Dette er en full-stack applikation, der viser, hvor meget du kan bruge om dagen frem til næste løn. Du kan oprette en bruger, gemme din profil og simulere køb. Køb opdaterer saldoen og det daglige rådighedsbeløb via Socket.IO. Express og Socket.IO er konfigureret med CORS for http://localhost:5173

Projektet bruger Svelte, Node.js, Express og MongoDB. Login bruger JWT, og hjemmesiden er stylet med frameworket Pico CSS. Derudover er der også brugt Prettier til formatering af koden med 4 i tabWidth og med semikolon. Favicon kommer fra https://favicon.io/emoji-favicons/money-with-wings/

## GDPR 

Appen gemmer emails og en hashet adgangskode til login. Økonomioplysninger og simulerede køb gemmes i den lokale MongoDB database, så brugeren kan
se sit budget og afprøve, hvordan et køb kan påvirke budgettet.

Man kan slette sin konto under Min profil → Slet min bruger. Det sletter
kontoen og alle oplysninger om brugeren fra den lokale MongoDB database.

Brugeren kan læse mere via linket "Privatliv" på login-siden.

## Opstart

Start MongoDB lokalt på `mongodb://localhost:27017`. Applikationen bruger databasen `budgetapp`.

Du kan kopiere `backend/.env.example` til ``ackend/.env``og indsætte den egen JWT nøgle 

**Backend**

```bash
cd backend
npm install
npm run dev
```

**Frontend** i en ny terminal fra projektets rodmappe

```bash
cd frontend
npm install
npm run dev
```

Åbn http://localhost:5173. Backend kører på port `8080`.

### Varer til simulatoren

Hvis databasen er tom, kan du tilføje eksempelvarer i `mongosh`.

```javascript
use budgetapp
db.products.insertMany([
    { name: "Rugbrød", price: 22 },
    { name: "Kaffe", price: 55 }
])
```

## API-endpoints

Backend kører på `http://localhost:8080`. Ruter markeret med JWT kræver headeren `Authorization: Bearer <token>`.

| Metode | Endpoint | Adgang | Formål |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Offentlig | Opret en bruger |
| POST | `/api/auth/login` | Offentlig | Log ind og modtag et JWT |
| GET | `/api/dashboard` | JWT | Validér token ved genindlæsning |
| GET | `/api/budgets/settings` | JWT | Hent profil og gemt saldo |
| PUT | `/api/budgets/settings` | JWT | Gem profil og eventuel saldo |
| GET | `/api/budgets/current` | JWT | Hent saldo, næste lønningsdag og dagligt rådighedsbeløb |
| GET | `/api/simulator/products` | JWT | Hent simulatorens varer |
| POST | `/api/simulator/purchases` | JWT | Registrer et simuleret køb |
| DELETE | `/api/users/delete` | JWT | Slet den indloggede bruger |

Efter et gennemført køb sender serveren Socket.IO-eventet `budget-updated` til brugerens room. Dashboardet henter derefter det opdaterede budget.

## Databasestruktur

MongoDB-databasen `budgetapp` har to collections.

| Collection | Felter |
| --- | --- |
| `users` | `_id`, `email`, `passwordHash`, `createdAt` samt `profile`, `budget` og `transactions`, når de er udfyldt |
| `products` | `_id`, `name` og `price` i kroner |

I hvert brugerdokument ligger økonomioplysningerne under `profile` med felterne `monthlyIncome`, `monthlyRent`, `monthlyInsurance`, `monthlyInternet`, `monthlySubscriptions`, `paydayType` og `payday`. Saldoen gemmes separat i samme dokument som `budget.balance`. Hvert simuleret køb gemmes i listen `transactions` med `productName`, `amount` og `createdAt`.

## Dokumentation brugt under udviklingen

Jeg har brugt følgende dokumentation under udviklingen.

- [Node.js](https://nodejs.org/docs/latest/api/documentation.html)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [MongoDB](https://www.mongodb.com/docs/development/)
- [Svelte](https://svelte.dev/docs/svelte/overview)
- [Pico CSS](https://picocss.com/docs) til styling
- [Socket.IO](https://socket.io/docs/v4/middlewares/)
- [Express](https://expressjs.com/en/5x/api/)
