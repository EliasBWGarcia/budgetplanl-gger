<script>
    import Login from "./Login.svelte";
    import Dashboard from "./Dashboard.svelte";

    let token = $state(null);

    function handleLoginSuccess(jwt) {
    token = jwt;
}
</script>

{#if token}
    <Dashboard/>
{:else}
    <Login onLoginSuccess={handleLoginSuccess} />
{/if}