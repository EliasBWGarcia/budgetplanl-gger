<script>
    import { onMount, onDestroy } from "svelte";
    import { Link } from "svelte-routing";
    import toastr from "toastr";
    import io from "socket.io-client";

    let { onLogout, token } = $props();

    let socket;

    let today = $state(null);
    let nextPayday = $state(null);
    let daysUntilPayday = $state(null);
    let balance = $state(null);
    let dailyBudget = $state(null);
    let isLoading = $state(true);
    let hasError = $state(false);

    onMount(() => {
        socket = io("http://localhost:8080", {
            auth: {
                token,
            },
        });

        async function getBudgetDetails() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/budgets/current",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    },
                );

                const data = await response.json();

                if (!response.ok) {
                    hasError = true;
                    toastr.error(data.message);
                    return;
                }

                today = data.today;
                nextPayday = data.nextPayday;
                daysUntilPayday = data.daysUntilPayday;
                balance = data.balance;
                dailyBudget = data.dailyBudget;
            } catch (error) {
                hasError = true;
                toastr.error("Budgettet kan ikke hentes");
            } finally {
                isLoading = false;
            }
        }

        socket.on("budget-updated", getBudgetDetails);

        getBudgetDetails();
    });

    onDestroy(() => {
        socket.disconnect();
    });
</script>

<nav>
    <ul>
        <li><strong>Budgetplanlægger</strong></li>
    </ul>
    <ul>
        <li><Link to="/profile">Profil</Link></li>
        <li><button class="outline" onclick={onLogout}>Log ud</button></li>
    </ul>
</nav>

<main>
    {#if isLoading}
        <p>Henter dit budget...</p>
    {:else if hasError}
        <p>Budgettet kunne ikke hentes. Prøv at genindlæse siden.</p>
    {:else if nextPayday == null}
        <div class="welcome">
            <h1>Velkommen til Budgetplanlægger</h1>
            <p>
                Se, hvor mange penge du kan bruge om dagen frem til næste løn.
            </p>

            <article>
                <h2>Kom godt i gang</h2>
                <ol>
                    <li>
                        <strong>Indkomst og lønningsdag</strong>
                        <p>
                            Angiv, hvad du får udbetalt hver måned, og hvornår
                            du får løn.
                        </p>
                    </li>
                    <li>
                        <strong>Faste udgifter</strong>
                        <p>
                            Indtast dine månedlige udgifter til husleje,
                            forsikringer, internet og abonnementer.
                        </p>
                    </li>
                    <li>
                        <strong>Nuværende saldo</strong>
                        <p>
                            Angiv, hvor meget du har til rådighed lige nu, så
                            dit daglige budget kan beregnes.
                        </p>
                    </li>
                </ol>
                <div class="welcome-action">
                    <Link role="button" to="/profile">Opret mit budget</Link>
                </div>
            </article>
        </div>
    {:else}
        <h1>Dit overblik</h1>
        <p>Dags dato: {today}</p>

        <article class="daily-budget">
            <h2>Dit daglige rådighedsbeløb</h2>
            {#if balance == null}
                <p>
                    Indtast din saldo på profilen for at se dit daglige
                    rådighedsbeløb.
                </p>
                <Link to="/profile">Indtast saldo</Link>
            {:else}
                <strong>{dailyBudget.toLocaleString("da-DK")} kr.</strong>
            {/if}

            {#if daysUntilPayday === 1}
                <p>1 dag til næste løn</p>
            {:else}
                <p>{daysUntilPayday} dage til næste løn</p>
            {/if}
        </article>

        <div class="grid">
            {#if balance != null}
                <article>
                    <h2>Nuværende saldo</h2>
                    <strong>{balance.toLocaleString("da-DK")} kr.</strong>
                </article>
            {/if}

            <article>
                <h2>Næste lønningsdag</h2>
                <strong>{nextPayday}</strong>
            </article>
        </div>

        <article>
            <h2>Netto simulator</h2>
            <p>Se, hvordan dine indkøb i Netto påvirker dit daglige budget.</p>
            <Link role="button" to="/nettoSimulator">
                Gå til Netto simulatoren
            </Link>
        </article>
    {/if}
</main>

<style>
    nav {
        flex-wrap: wrap;
        margin-bottom: 28px;
    }

    h1 {
        font-size: 1.6rem;
    }

    h2 {
        font-size: 1.15rem;
        margin-bottom: 0.5rem;
    }

    .welcome {
        max-width: 760px;
        margin: 0 auto;
    }

    .welcome h1,
    .welcome > p,
    .welcome-action {
        text-align: center;
    }

    .welcome article {
        padding: 1.5rem;
    }

    .welcome ol {
        margin: 1rem 0 1.5rem;
    }

    .daily-budget {
        text-align: center;
        padding: 32px 16px;
    }

    .daily-budget p {
        margin: 8px 0 0;
    }

    article strong {
        overflow-wrap: anywhere;
    }
</style>
