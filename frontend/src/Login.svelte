<script>
    let email = $state("")
    let password = $state("")
    let { onLoginSuccess, onLoginFailure} = $props();
    

    async function handleLogin() {
        const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

       if (!response.ok) {
            onLoginFailure(data.message);
            return 
       }

       onLoginSuccess(data.token, data.message);

       console.log("login lykkedes");
    }


</script>

<section>
    <h1>Budgetplanlægger</h1>

    <p>Dette er en hjemmeside, der beregner hvor mange penge, du må bruge om dagen beregnet på din indkomst, udgifter og eventuelle opsparinger, uden at du ødelægger budgettet.</p>

    <fieldset>
        <label for="email">Email</label>
        <input
            id="email"
            type="email"
            bind:value={email}
        >

        <label for="password">Password</label>
        <input
            id="password"
            type="password"
            bind:value={password}
        >

        <button type="button" onclick={handleLogin}>Log ind</button>
        
    </fieldset>
</section>

<style>

    h1, p {
        text-align: center;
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
</style>