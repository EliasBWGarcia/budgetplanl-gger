<script>
    import { Link } from "svelte-routing";
    import toastr from "toastr";

    let email = $state("");
    let password = $state("");
    let confirmPassword = $state("");
    let isRegistering = $state(false);
    let { onLoginSuccess, onLoginFailure } = $props();

    function toggleRegistration() {
        isRegistering = !isRegistering;
        password = "";
        confirmPassword = "";
    }

    async function handleRegister() {
        if (!email || !password || !confirmPassword) {
            return onLoginFailure("Du skal udfylde alle felter");
        }

        // dette regex er taget fra https://www.geeksforgeeks.org/javascript/how-to-validate-email-address-using-regexp-in-javascript/
        const emailRegexPattern =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        const isEmailValid = emailRegexPattern.test(email);

        if (!isEmailValid) {
            return onLoginFailure("Indtast en gyldig email");
        }

        if (password.length < 8) {
            return onLoginFailure("Kodeordet skal være mindst 8 tegn");
        }

        if (password !== confirmPassword) {
            return onLoginFailure("Adgangskoderne er ikke ens");
        }

        try {
            const response = await fetch(
                "http://localhost:8080/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                return onLoginFailure(data.message);
            }

            toastr.success(data.message);
            toggleRegistration();
        } catch (error) {
            onLoginFailure(
                "Registreringen kunne ikke gennemføres, men prøv igen",
            );
        }
    }

    async function handleLogin() {
        try {
            const response = await fetch(
                "http://localhost:8080/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                onLoginFailure(data.message);
                return;
            }

            onLoginSuccess(data.token, data.message);
        } catch (error) {
            onLoginFailure("Login kunne ikke gennemføres, men prøv igen");
        }
    }
</script>

<section>
    <h1>Budgetplanlægger</h1>

    {#if isRegistering}
        <h2>Opret bruger</h2>
    {:else}
        <h2>Log ind</h2>
    {/if}

    <fieldset>
        <label for="email">Email</label>
        <input id="email" type="email" bind:value={email} />

        <label for="password">Password</label>
        <input id="password" type="password" bind:value={password} />

        {#if isRegistering}
            <label for="confirmPassword">Gentag adgangskode</label>
            <input
                id="confirmPassword"
                type="password"
                bind:value={confirmPassword}
            />

            <button type="button" onclick={handleRegister}>Opret bruger</button>
            <button type="button" onclick={toggleRegistration}>
                Tilbage til login
            </button>
        {:else}
            <button type="button" onclick={handleLogin}>Log ind</button>
            <button type="button" onclick={toggleRegistration}>
                Opret en bruger
            </button>
        {/if}
    </fieldset>

    <p class="privacy-link"><Link to="/gdpr">Privatliv</Link></p>
</section>

<style>
    h1 {
        margin-top: 150px;
        text-align: center;
    }

    h2 {
        text-align: center;
        margin-top: 150px;
    }

    fieldset {
        width: 100%;
        max-width: 600px;
        margin: 30px auto;
        padding: 30px;
    }

    input {
        width: 100%;
        margin-bottom: 25px;
    }

    button {
        width: 100%;
    }

    .privacy-link {
        text-align: center;
    }
</style>
