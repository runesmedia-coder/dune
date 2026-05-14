const jobs = [
  {
    id: crypto.randomUUID(),
    title: "Deck renovation",
    category: "Construction",
    budget: 8500,
    description: "Need old wooden deck replaced with composite decking.",
    bids: [
      { contractor: "Summit Builds", amount: 7900, eta: "10 days" },
      { contractor: "Prime Renovations", amount: 8400, eta: "2 weeks" }
    ]
  }
];

const jobForm = document.getElementById("job-form");
const jobsContainer = document.getElementById("jobs");
const template = document.getElementById("job-template");

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function render() {
  jobsContainer.innerHTML = "";

  if (!jobs.length) {
    jobsContainer.innerHTML = '<p class="card">No jobs listed yet. Add one to get started.</p>';
    return;
  }

  for (const job of jobs) {
    const fragment = template.content.cloneNode(true);
    fragment.querySelector(".job-title").textContent = job.title;
    fragment.querySelector(".job-meta").textContent = `${job.category} · Budget ${formatCurrency(job.budget)}`;
    fragment.querySelector(".job-description").textContent = job.description;

    const bidList = fragment.querySelector(".bid-list");
    if (!job.bids.length) {
      bidList.innerHTML = "<li>No bids yet.</li>";
    } else {
      for (const bid of job.bids) {
        const li = document.createElement("li");
        li.textContent = `${bid.contractor} bid ${formatCurrency(bid.amount)} · ETA: ${bid.eta}`;
        bidList.appendChild(li);
      }
    }

    const bidForm = fragment.querySelector(".bid-form");
    bidForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const contractor = bidForm.querySelector(".contractor").value.trim();
      const amount = Number(bidForm.querySelector(".amount").value);
      const eta = bidForm.querySelector(".eta").value.trim();
      if (!contractor || !amount || !eta) return;

      job.bids.push({ contractor, amount, eta });
      render();
    });

    jobsContainer.appendChild(fragment);
  }
}

jobForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("title").value.trim();
  const category = document.getElementById("category").value;
  const budget = Number(document.getElementById("budget").value);
  const description = document.getElementById("description").value.trim();

  if (!title || !category || !budget || !description) return;

  jobs.unshift({
    id: crypto.randomUUID(),
    title,
    category,
    budget,
    description,
    bids: []
  });

  jobForm.reset();
  render();
});

render();
