<script>
  import { framework, layers } from './data.js';

  const STORAGE_KEY = 'archimate-quickstart-nodes';

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) {}
    return framework.nodes.map((n) => ({ ...n }));
  }

  let nodes = load();
  let query = '';
  let selected = null;
  let newName = '';
  let newType = 'application';
  let newDesc = '';

  $: localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
  $: q = query.trim().toLowerCase();
  $: visible = nodes.filter(
    (n) => !q || n.name.toLowerCase().includes(q) || n.description.toLowerCase().includes(q)
  );

  function addNode() {
    const name = newName.trim();
    if (!name || nodes.some((n) => n.name === name)) return;
    nodes = [...nodes, { name, type: newType, description: newDesc.trim() }];
    newName = '';
    newDesc = '';
  }

  function removeNode(node) {
    nodes = nodes.filter((n) => n !== node);
    if (selected === node) selected = null;
  }

  function reset() {
    nodes = framework.nodes.map((n) => ({ ...n }));
    selected = null;
  }
</script>

<main>
  <header>
    <h1>{framework.name}</h1>
    <input placeholder="Search components…" bind:value={query} />
  </header>

  <div class="layout">
    <section class="layers">
      {#each layers as layer}
        <div class="layer">
          <h2>{layer.label}</h2>
          <div class="cards">
            {#each visible.filter((n) => n.type === layer.type) as node (node.name)}
              <button
                class="card"
                class:active={selected === node}
                style="background:{layer.color}"
                on:click={() => (selected = node)}
              >
                {node.name}
              </button>
            {:else}
              <p class="empty">None</p>
            {/each}
          </div>
        </div>
      {/each}
    </section>

    <aside>
      {#if selected}
        <h2>{selected.name}</h2>
        <p class="type">{selected.type}</p>
        <label>
          Description
          <textarea rows="4" bind:value={selected.description} on:input={() => (nodes = nodes)}></textarea>
        </label>
        <button class="danger" on:click={() => removeNode(selected)}>Remove</button>
      {:else}
        <p>Select a component to see its details.</p>
      {/if}

      <hr />
      <h3>Add component</h3>
      <form on:submit|preventDefault={addNode}>
        <input placeholder="Name" bind:value={newName} />
        <select bind:value={newType}>
          {#each layers as layer}
            <option value={layer.type}>{layer.type}</option>
          {/each}
        </select>
        <textarea rows="2" placeholder="Description" bind:value={newDesc}></textarea>
        <button type="submit">Add</button>
      </form>
      <button class="link" on:click={reset}>Reset to workspace data</button>
    </aside>
  </div>
</main>

<style>
  :global(body) { margin: 0; font-family: system-ui, sans-serif; background: #f6f7f9; color: #222; }
  main { max-width: 1100px; margin: 0 auto; padding: 1rem; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
  header input { padding: 0.5rem; width: 260px; }
  .layout { display: grid; grid-template-columns: 1fr 300px; gap: 1rem; }
  .layer { background: #fff; border-radius: 8px; padding: 0.75rem; margin-bottom: 0.75rem; box-shadow: 0 1px 3px #0001; }
  .layer h2 { margin: 0 0 0.5rem; font-size: 1rem; }
  .cards { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .card { border: 1px solid #0003; border-radius: 4px; padding: 0.75rem 1rem; cursor: pointer; min-width: 130px; font-size: 0.95rem; }
  .card.active { outline: 3px solid #3366cc; }
  .empty { color: #888; margin: 0; }
  aside { background: #fff; border-radius: 8px; padding: 0.75rem; box-shadow: 0 1px 3px #0001; }
  aside h2 { margin-top: 0; }
  .type { text-transform: uppercase; font-size: 0.75rem; color: #666; }
  label, form { display: flex; flex-direction: column; gap: 0.4rem; }
  textarea, input, select { font: inherit; padding: 0.4rem; }
  button { font: inherit; padding: 0.4rem 0.8rem; margin-top: 0.4rem; cursor: pointer; }
  .danger { color: #b00; }
  .link { background: none; border: none; color: #3366cc; padding: 0; margin-top: 0.75rem; }
  @media (max-width: 760px) { .layout { grid-template-columns: 1fr; } }
</style>
