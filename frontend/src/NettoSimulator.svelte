<script>
    import { onMount } from "svelte";
    import { Link } from "svelte-routing";
    import toastr from "toastr";

    let { token } = $props();
    let products = $state([]);
    let balance = $state(null);
    let dailyBudget = $state(null);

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
                return toastr.error(data.message);
            }

            balance = data.balance;
            dailyBudget = data.dailyBudget;
        } catch (error) {
            toastr.error("Budgettet kunne ikke hentes");
        }
    }

    async function handlePurchase(productId) {
        try {
            const response = await fetch(
                "http://localhost:8080/api/simulator/purchases",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ productId }),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                return toastr.error(data.message);
            }

            toastr.success(data.message);
            await getBudgetDetails();
        } catch (error) {
            toastr.error("Købet kunne ikke gennemføres");
        }
    }

    onMount(() => {
        async function getProducts() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/simulator/products",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    },
                );

                const data = await response.json();

                if (!response.ok) {
                    return toastr.error(data.message);
                }

                products = data.products;
            } catch (error) {
                toastr.error("Produkterne kunne ikke hentes");
            }
        }

        getBudgetDetails();
        getProducts();
    });
</script>

<header>
    <h1>Netto Simulator</h1>
    <nav>
        <ul>
            <li><Link to="/dashboard">Tilbage til dashboardet</Link></li>
        </ul>
    </nav>
</header>

<section>
    {#if balance != null && dailyBudget != null}
        <p>Nuværende saldo: {balance.toLocaleString("da-DK")} kr.</p>
        <p>Dagligt rådighedsbeløb: {dailyBudget.toLocaleString("da-DK")} kr.</p>
    {:else}
        <p>
            Indtast din saldo på profilsiden for at få et overblik her over dit
            budget
        </p>
    {/if}
</section>

<table>
    <thead>
        <tr>
            <th>Produkt</th>
            <th>Pris</th>
            <th>Køb</th>
        </tr>
    </thead>
    <tbody>
        {#each products as product}
            <tr>
                <td>{product.name}</td>
                <td>{product.price.toLocaleString("da-DK")} kr.</td>
                <td>
                    <button onclick={() => handlePurchase(product._id)}>
                        Køb
                    </button>
                </td>
            </tr>
        {/each}
    </tbody>
</table>

<style>
    header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        margin-bottom: 20px;
    }

    h1 {
        margin: 0;
    }
</style>
