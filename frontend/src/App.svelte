<script>
    import Login from "./Login.svelte";
    import Dashboard from "./Dashboard.svelte";
    import { Router, Route, navigate } from "svelte-routing";
    import { onMount } from "svelte";
    import verifyToken from "./utils/verifyToken";
    import Profile from "./Profile.svelte";
    import toastr from "toastr";
    import NettoSimulator from "./NettoSimulator.svelte";
    import Gdpr from "./Gdpr.svelte";

    let token = $state(sessionStorage.getItem("token"));
    let isTokenVerified = $state(false);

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
                if (window.location.pathname !== "/gdpr") {
                    navigate("/");
                }
            }
        }

        checkValidityOfToken();
    });

    function handleLoginError(loginErrorMessage) {
        toastr.error(loginErrorMessage);
    }

    function handleLoginSuccess(jwt, loginSuccesMessage) {
        token = jwt;
        isTokenVerified = true;
        toastr.success(loginSuccesMessage);
        sessionStorage.setItem("token", jwt);
        navigate("/dashboard");
    }

    function handleLogout() {
        token = null;
        isTokenVerified = false;
        sessionStorage.removeItem("token");
        navigate("/");
    }
</script>

<Router>
    <Route path="/">
        <Login
            onLoginSuccess={handleLoginSuccess}
            onLoginFailure={handleLoginError}
        />
    </Route>

    <Route path="/gdpr">
        <Gdpr />
    </Route>

    <Route path="/dashboard">
        {#if token && isTokenVerified}
            <Dashboard onLogout={handleLogout} {token} />
        {:else}
            <Login
                onLoginSuccess={handleLoginSuccess}
                onLoginFailure={handleLoginError}
            />
        {/if}
    </Route>

    <Route path="/nettoSimulator">
        {#if token && isTokenVerified}
            <NettoSimulator {token} />
        {:else}
            <Login
                onLoginSuccess={handleLoginSuccess}
                onLoginFailure={handleLoginError}
            />
        {/if}
    </Route>

    <Route path="/profile">
        {#if token && isTokenVerified}
            <Profile {token} onLogout={handleLogout} />
        {:else}
            <Login
                onLoginSuccess={handleLoginSuccess}
                onLoginFailure={handleLoginError}
            />
        {/if}
    </Route>
</Router>

<style>
</style>
