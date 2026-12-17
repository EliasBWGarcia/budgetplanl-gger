<script>
    import { Link, navigate } from "svelte-routing";
    import toastr from "toastr";
    import { onMount } from "svelte";

    let { token, onLogout } = $props();

    let monthlyIncome = $state(null);
    let monthlyRent = $state(null);
    let monthlyInsurance = $state(null);
    let monthlyInternet = $state(null);
    let monthlySubscriptions = $state(null);
    let paydayType = $state("lastWeekDay");
    let payday = $state(null);
    let balance = $state(null);
    let showDeleteModal = $state(false);
    let isDeleting = $state(false);

    function openDialog(dialog) {
        dialog.showModal();
    }

    async function handleDeleteUser() {
        isDeleting = true;

        try {
            const response = await fetch(
                "http://localhost:8080/api/users/delete",
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );

            const data = await response.json();

            if (!response.ok) {
                toastr.error(data.message);
                return;
            }

            showDeleteModal = false;
            toastr.success(data.message);
            onLogout();
        } catch (error) {
            toastr.error("Din bruger kunne ikke slettes");
        } finally {
            isDeleting = false;
        }
    }

    onMount(() => {
        async function getProfile() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/budgets/settings",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    },
                );

                const data = await response.json();

                if (!response.ok) {
                    toastr.error(data.message);
                    return;
                }

                if (data.budget && data.budget.balance != null) {
                    balance = data.budget.balance;
                }

                if (!data.profile) {
                    return;
                }

                monthlyIncome = data.profile.monthlyIncome;
                monthlyRent = data.profile.monthlyRent;
                monthlyInsurance = data.profile.monthlyInsurance;
                monthlyInternet = data.profile.monthlyInternet;
                monthlySubscriptions = data.profile.monthlySubscriptions;
                paydayType = data.profile.paydayType;
                payday = data.profile.payday;
            } catch (error) {
                toastr.error("Profilen kunne ikke hentes");
            }
        }

        getProfile();
    });

    async function handleSaveProfile() {
        if (!monthlyIncome || monthlyIncome <= 0) {
            toastr.error("Indkomsten skal være større end 0");
            return;
        }

        if (paydayType === "lastWeekDay") {
            payday = null;
        } else if (!payday || payday < 1 || payday > 31) {
            toastr.error("Vælg en lønningsdag mellem 1 og 31");
            return;
        }

        const isExpenseMissing =
            monthlyRent == null ||
            monthlyInsurance == null ||
            monthlyInternet == null ||
            monthlySubscriptions == null;

        const isExpenseNegative =
            monthlyRent < 0 ||
            monthlyInsurance < 0 ||
            monthlyInternet < 0 ||
            monthlySubscriptions < 0;

        if (isExpenseMissing) {
            toastr.error(
                "Udfyld alle faste udgifter. Skriv 0, hvis du ikke har udgiften.",
            );
            return;
        }

        if (isExpenseNegative) {
            toastr.error("Udgifterne må ikke være negative");
            return;
        }

        if (balance < 0) {
            toastr.error("Saldoen må ikke være negativ");
            return;
        }

        const totalExpenses =
            monthlyRent +
            monthlyInsurance +
            monthlyInternet +
            monthlySubscriptions;

        if (totalExpenses > monthlyIncome) {
            toastr.warning("Dine faste udgifter er højere end din indkomst");
        }

        const profile = {
            monthlyIncome,
            monthlyRent,
            monthlyInsurance,
            monthlyInternet,
            monthlySubscriptions,
            paydayType,
            payday,
            balance,
        };

        try {
            const response = await fetch(
                "http://localhost:8080/api/budgets/settings",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(profile),
                },
            );

            const data = await response.json();

            if (!response.ok) {
                toastr.error(data.message);
                return;
            }

            toastr.success(data.message);
            navigate("/dashboard");
        } catch (error) {
            toastr.error("Profilen kunne ikke gemmes");
        }
    }
</script>

<header>
    <h1>Min profil</h1>
    <nav>
        <ul>
            <li><Link to="/dashboard">Tilbage til dashboardet</Link></li>
        </ul>
    </nav>
</header>

<p>
    Indtast de nedenstående oplysninger, så dit daglige budget kan beregnes ud
    fra fælgende oplysninger.
</p>

<section>
    <label for="monthlyIncome">Hvad er din månedlige indkomst?</label>

    <input
        placeholder="kr"
        type="number"
        id="monthlyIncome"
        bind:value={monthlyIncome}
    />

    <label for="paydayType">Hvornår får du løn?</label>

    <select id="paydayType" bind:value={paydayType}>
        <option value="lastWeekDay">Sidste hverdag i måneden</option>
        <option value="fixedDate">Fast</option>
    </select>

    {#if paydayType === "fixedDate"}
        <label for="payday">Hvilken dag i måneden?</label>
        <input
            placeholder="1-31"
            type="number"
            id="payday"
            bind:value={payday}
        />
    {/if}
</section>

<section>
    <h2>Faste udgifter</h2>

    <label for="monthlyRent">Hvad betaler du i husleje?</label>
    <input
        placeholder="kr"
        type="number"
        id="monthlyRent"
        bind:value={monthlyRent}
    />

    <label for="monthlyInsurance">
        Hvad betaler du for forsikringer om måneden?
    </label>
    <input
        placeholder="kr"
        type="number"
        id="monthlyInsurance"
        bind:value={monthlyInsurance}
    />

    <label for="monthlyInternet">
        Hvad betaler du for internet om måneden?
    </label>
    <input
        placeholder="kr"
        type="number"
        id="monthlyInternet"
        bind:value={monthlyInternet}
    />

    <label for="monthlySubscriptions">
        Hvad betaler du for abonnementer om måneden?
    </label>
    <input
        placeholder="kr"
        type="number"
        id="monthlySubscriptions"
        bind:value={monthlySubscriptions}
    />
</section>

<section>
    <h2>Nuværende saldo</h2>

    <label for="balance">
        Hvor mange penge har du lige nu udover opsparinger?
    </label>
    <input placeholder="kr" type="number" id="balance" bind:value={balance} />
</section>

<div class="profile-actions">
    <button onclick={handleSaveProfile}>
        Gem oplysninger og beregn budgettet
    </button>
    <button
        type="button"
        class="outline delete-user"
        onclick={() => (showDeleteModal = true)}
    >
        Slet min bruger
    </button>
</div>

{#if showDeleteModal}
    <dialog use:openDialog onclose={() => (showDeleteModal = false)}>
        <article>
            <h2>Slet min bruger</h2>
            <p>Er du sikker på, at du vil slette din bruger?</p>
            <p>
                Din profil, dit budget og dine køb slettes permanent. Det kan
                ikke fortrydes.
            </p>

            <form method="dialog">
                <button type="submit" class="secondary">Annuller</button>
                <button
                    type="button"
                    onclick={handleDeleteUser}
                    disabled={isDeleting}
                >
                    Ja, jeg er sikker
                </button>
            </form>
        </article>
    </dialog>
{/if}

<style>
    .profile-actions button {
        margin-bottom: 0;
    }

    .delete-user {
        margin-left: auto;
        color: #ff8585;
        border-color: currentColor;
    }

    dialog form {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 12px;
        margin: 0;
    }

    dialog button {
        width: auto;
        margin: 0;
    }

    header,
    .profile-actions {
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
