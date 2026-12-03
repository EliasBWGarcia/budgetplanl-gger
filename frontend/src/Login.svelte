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

       onLoginSuccess(data.token);

       console.log("login lykkedes");
    }


</script>

<fieldset>
    <legend>Log ind</legend>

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