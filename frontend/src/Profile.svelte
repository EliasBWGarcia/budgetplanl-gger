<script>
    import {Link} from "svelte-routing"

    let monthlyIncome = $state(0)
    let monthlyRent = $state(0)
</script>

<h1>Min profil</h1>

<Link to="/dashboard">Tilbage til dashboard</Link>

<p>Indtast de nedenstående oplysninger, så vi kan beregne dit daglige budget ud fra dine udgifter og indkomster.</p>

<label for="montlyIncome">Hvad er din månedlige indkomst?</label>
<p>{monthlyIncome}</p>
<input type="number" id="monthlyIncome" bind:value={monthlyIncome}>

<label for="monthlyRent">Hvad betaler du i husleje?</label>
<p>{monthlyRent}</p>
<input type="number">