// Slice data (static). Rendered with textContent only, so titles are never interpreted as HTML.
window.SLICE = {
  name: "Checkout slice",
  nodes: [
    {
      title: "Checkout journey",
      type: "Journey",
      status: "existing",
      description: "Checkout journey description",
      personas: [{ name: "Priya Raman", jobTitle: "Operations Manager", involvement: "Pays for an order" }]
    },
    {
      title: "Payments framework",
      type: "Framework",
      status: "existing",
      description: "Payments framework description",
      personas: []
    },
    {
      title: "Refund idea \u003cscript> @someone",
      type: "Undefined",
      status: "undefined",
      description: "Refund idea \u003cscript> @someone description",
      personas: []
    }
  ],
  connections: [
    { from: "Checkout journey", to: "Payments framework", type: "depends" }
  ],
  story: [
    { title: "Pay", text: "The customer pays for the order and gets a receipt.", nodes: ["Checkout journey", "Payments framework"] }
  ]
};
