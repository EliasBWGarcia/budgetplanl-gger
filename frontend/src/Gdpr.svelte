<script>
    import { Link } from "svelte-routing";
</script>

<main>
    <nav>
        <ul>
            <li><Link to="/">Tilbage til login</Link></li>
        </ul>
    </nav>

    <h1>Privatliv og gdpr</h1>
    
    <article>
        <h2>Hvad gemmer appen?</h2>
        <p>
            Din email og en hashet adgangskode bliver gemt, så du kan logge
            ind. Din profil, indtastet saldo og øvrige økonomiske oplysninger + dine simulerede køb gemmes i den lokale
            MongoDB database.
        </p>
        <p>
            Dit login token gemmes i browserfanens sessionStorage og fjernes,
            når du logger ud i fanen. 
        </p>

        <h2>Hvordan sletter jeg min konto?</h2>
        <p>
            Vælg <strong>Slet min bruger</strong> under <strong>Min profil</strong>.
            Når du bekræfter, slettes kontoen, profilen, saldoen og dine
            simulerede køb fra den lokale database. 
            Det vil sige, alle de oplysninger der er blevet gemt af dig, bliver slettet fra databasen
        </p>
    </article>
</main>
