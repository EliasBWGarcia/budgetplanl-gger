
<script>
    import {Link} from "svelte-routing"

    let {onLogout} = $props()
</script>
<Link to="/profile">Profil</Link>

<h1>Dashboardet er under udviklingg</h1>

<a href="https://ethereal.email/message/axCZ0z8s.MMEfzkNaxCZ1UbJX06X4pmIAAAAAZ9Ut2aID6PuPftxg4YnIJY">Se simuleret email notifikation her</a>



<button onclick={onLogout}>Log ud</button>