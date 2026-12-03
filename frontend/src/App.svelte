<script>
    import Login from "./Login.svelte";
    import Dashboard from "./Dashboard.svelte";
    import { Router, Route, navigate} from "svelte-routing"
    import {onMount} from "svelte"
    import verifyToken from "./utils/verifyToken";

    let token = $state(sessionStorage.getItem("token"))
    let isTokenVerified = $state(false)
    let notification = $state("")

    onMount(() => {
    async function checkValidityOfToken() {
        if (!token) return;

        const isValid = await verifyToken(token);

        if (isValid) {
            isTokenVerified = true;
        } else {
            isTokenVerified = false;
            token = null;
            sessionStorage.removeItem("token");
            navigate("/");
        }
    }

    checkValidityOfToken();
});

    function handleLoginSuccess(jwt) {
        token = jwt;
        isTokenVerified = true
        notification = "Du er nu logget ind"
        sessionStorage.setItem("token", jwt)

        navigate("/dashboard")

        setTimeout(() => {
            notification = ""
        }, 2000);
    }

    function handleLogout() {
        token = null  
        isTokenVerified = false  
        sessionStorage.removeItem("token") // Man kan teste og se om det her virker, hvis man går ind under application i dev tools på hjemmesiden og klikker session storage. Man kan se, at sin token forsvinder, når man logger ud.
        navigate("/")
    }

</script>

<p class="notification">{notification}</p>

<Router>
    <Route path = "/">
        <Login onLoginSuccess={handleLoginSuccess}/>
    </Route>

    <Route path = "/dashboard">
        {#if token && isTokenVerified}
            <Dashboard onLogout={handleLogout}/>
        {:else}
            <Login onLoginSuccess={handleLoginSuccess} />
        {/if}
    </Route>
</Router>

<style>
    .notification {
        background-color: green;
        color: black;
        padding: 8px;
        margin: 12px;
    }
</style>