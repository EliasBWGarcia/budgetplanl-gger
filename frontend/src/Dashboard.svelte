
<script>
    import { onMount, onDestroy } from "svelte";
    import {Link} from "svelte-routing"
    import toastr from "toastr";
    import io from "socket.io-client";

    let {onLogout, token} = $props()

    let socket

    let today = $state(null)
    let nextPayday = $state(null)
    let daysUntilPayday = $state(null)
    let balance = $state(null)
    let dailyBudget = $state(null)
    let isLoading = $state(true)
    let hasError = $state(false)

    onMount(() => {
        socket = io("http://localhost:8080", {
            auth: {
                token
            }
        })

        async function getBudgetDetails() {
            try {
                const response = await fetch("http://localhost:8080/api/budgets/current", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                const data = await response.json()

                if (!response.ok) {
                    hasError = true
                    toastr.error(data.message)
                    return
                }

                today = data.today
                nextPayday = data.nextPayday
                daysUntilPayday = data.daysUntilPayday
                balance = data.balance
                dailyBudget = data.dailyBudget

            } catch (error) {
                hasError = true
                toastr.error("Budgettet kan ikke hentes")
            } finally {
                isLoading = false
            }
        }

        socket.on("budget-updated", getBudgetDetails)

        getBudgetDetails()
    })

    onDestroy(() => {
        socket.disconnect()
    })



</script>
<Link to="/profile">Profil</Link>

<h1>Budgetplanlægger</h1>

{#if isLoading}
    <p>Henter dit budget..</p>

{:else if hasError}
    <p>Budgettet kunne ikke hentes. Prøv at genindlæse siden.</p>

{:else if nextPayday == null}
    <p>Udfyld profilen for at komme i gang</p>
    <Link to="/profile">Udfyld profilen</Link>

{:else}
    <p>Dags dato: {today}</p>

    {#if balance == null}
        <p>Indtast din saldo på profilen for at se dit daglige rådighedsbeløb.</p>
        <Link to="/profile">Indtast saldo</Link>

    {:else}
        <section>
            <h2>Dit daglige rådighedsbeløb</h2>
            <p><strong>{dailyBudget.toLocaleString("da-DK")} kr.</strong></p>
        </section>

        <section>
            <h2>Nuværende saldo</h2>
            <p>{balance.toLocaleString("da-DK")} kr.</p>
        </section>
    {/if}

    <section>
        <h2>Næste lønningsdag</h2>
        <p>{nextPayday}</p>
        {#if daysUntilPayday === 1}
            <p>1 dag til næste løn</p>

        {:else}
            <p>{daysUntilPayday} dage til næste løn</p>
            
        {/if}
    </section>

    <section>
        <Link to="/nettoSimulator">Gå shop amok</Link>
    </section>
{/if}

<a href="https://ethereal.email/message/axCZ0z8s.MMEfzkNaxCZ1UbJX06X4pmIAAAAAZ9Ut2aID6PuPftxg4YnIJY">Se simuleret email notifikation her</a>



<button onclick={onLogout}>Log ud</button>
