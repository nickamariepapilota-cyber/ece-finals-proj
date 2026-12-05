
const animals = [
  {
    name: "Visayan Hornbill",
    scientific: "Penelopides panini",
    status: "ENDANGERED",
    image: "images/visayan-hornbill.jpeg",
    description: "The Visayan Hornbill is a rare forest bird native to Panay and Negros. Known for its distinctive bill and colorful appearance, this bird plays an essential role in maintaining healthy forests.",
    habitat: "Tropical forests of Panay and Negros, particularly areas with mature trees.",
    threats: "Deforestation, habitat fragmentation, and hunting threaten its survival.",
    importance: "The Visayan Hornbill disperses seeds from the fruits it eats, helping forests regenerate and supporting biodiversity."
  },
  {
    name: "Visayan Spotted Deer",
    scientific: "Rusa alfredi",
    status: "ENDANGERED",
    image: "images/visayan-deer.jpeg",
    description: "The Visayan Spotted Deer is one of the rarest deer species in the world. Recognized by its beautiful spotted coat, it is native to the islands of Panay and Negros.",
    habitat: "Remaining tropical forest habitats of Panay and Negros.",
    threats: "Illegal hunting, deforestation, and habitat fragmentation have severely reduced its population.",
    importance: "As a native herbivore, the Visayan Spotted Deer contributes to ecological balance and vegetation dynamics in its forest habitat."
  },
  {
    name: "Visayan Warty Pig",
    scientific: "Sus cebifrons",
    status: "CRITICALLY ENDANGERED",
    image: "images/warty-pig.jpeg",
    description: "The Visayan Warty Pig is a rare wild pig found in the Philippines. It is recognized for its distinctive facial features and the long mane developed by adult males.",
    habitat: "Remaining forests and forest-edge habitats on Panay and Negros.",
    threats: "Habitat destruction, hunting, and hybridization with domestic pigs threaten its survival.",
    importance: "Its natural foraging behavior helps disturb and mix forest soil, influencing nutrient cycling and plant regeneration."
  },
  {
    name: "Dulungan (Rufous-headed Hornbill)",
    scientific: "Rhabdotorrhinus waldeni",
    status: "CRITICALLY ENDANGERED",
    image: "images/dulungan.jpeg",
    description: "The Dulungan, also known as the Rufous-headed Hornbill, is one of the most remarkable birds in the Visayas. Its striking reddish head and large curved bill make it easily recognizable. It is a symbol of wildlife conservation in Panay.",
    habitat: "Remaining tropical forests of Panay and Negros, especially forests with large nesting trees.",
    threats: "Deforestation, habitat fragmentation, and hunting have contributed to its population decline.",
    importance: "The Dulungan is an important seed disperser. By spreading seeds throughout the forest, it supports forest regeneration and biodiversity."
  },
  {
    name: "Negros Bleeding-heart Dove",
    scientific: "Gallicolumba keayi",
    status: "CRITICALLY ENDANGERED",
    image: "images/bleeding-heart.jpeg",
    description: "The Negros Bleeding-heart Dove is a rare ground-dwelling bird native to the Visayas. It is recognized by the vivid red patch on its chest, which resembles a bleeding heart.",
    habitat: "Remaining lowland tropical forests of Negros and Panay, particularly areas with dense forest vegetation.",
    threats: "Habitat loss, forest fragmentation, and hunting threaten this rare bird.",
    importance: "The Negros Bleeding-heart Dove contributes to the forest ecosystem through its feeding behavior and potential role in seed dispersal."
  },
  {
    name: "Panay Monitor Lizard / Mabitang",
    scientific: "Varanus mabitang",
    status: "ENDANGERED",
    image: "images/monitor-lizard.jpeg",
    description: "The Panay Monitor Lizard, or Mabitang, is a rare, largely fruit-eating, tree-dwelling monitor lizard endemic to Panay's forests. Unlike many monitor lizards that are strictly carnivorous, Varanus mabitang feeds heavily on forest fruits.",
    habitat: "Tropical forests of Panay Island, particularly arboreal and forest habitats where native fruiting trees occur.",
    threats: "Habitat loss, forest fragmentation, and hunting threaten its limited population.",
    importance: "As a fruit-eating arboreal species, it helps disperse seeds from forest fruits and supports ecological balance in Panay's forests."
  },
  {
    name: "Philippine Tarsier",
    scientific: "Carlito syrichta",
    status: "NEAR THREATENED",
    image: "images/ph-tarsiers.jpeg",
    description: "The Philippine Tarsier is a small primate found in parts of the Visayas such as Bohol, Samar, and Leyte, as well as Mindanao. While famous in eco-tourism, it is highly sensitive to environmental changes.",
    habitat: "Dense secondary growth, bamboo thickets, bushes, and forest edges in parts of the Visayas (including Bohol, Samar, and Leyte) and Mindanao.",
    threats: "Habitat fragmentation, human disturbance, and improper captivity threaten wild populations.",
    importance: "As an insectivorous primate, it helps keep insect populations in check within local forest and shrubland ecosystems."
  }
];


// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// ========================================
// 2. WILDLIFE CAROUSEL
// ========================================

const animalImage = document.getElementById("animalImage");

if (animalImage) {
  let currentIndex = 0;

  const animalName = document.getElementById("animalName");
  const scientificName = document.getElementById("scientificName");
  const animalStatus = document.getElementById("animalStatus");
  const animalNumber = document.getElementById("animalNumber");
  const animalDescription = document.getElementById("animalDescription");
  const animalHabitat = document.getElementById("animalHabitat");
  const animalThreats = document.getElementById("animalThreats");
  const animalImportance = document.getElementById("animalImportance");
  const animalDetails = document.getElementById("animalDetails");
  const learnMoreBtn = document.getElementById("learnMoreBtn");
  const expandIcon = document.getElementById("expandIcon");
  const dotsContainer = document.getElementById("carouselDots");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  function showAnimal(index) {
    currentIndex = (index + animals.length) % animals.length;
    const animal = animals[currentIndex];

    animalImage.src = animal.image;
    animalImage.alt = animal.name;

    if (animalName) animalName.textContent = animal.name;
    if (scientificName) scientificName.textContent = animal.scientific;
    if (animalStatus) animalStatus.textContent = animal.status;

    if (animalNumber) {
      animalNumber.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(animals.length).padStart(2, "0");
    }

    if (animalDescription) animalDescription.textContent = animal.description;
    if (animalHabitat) animalHabitat.textContent = animal.habitat;
    if (animalThreats) animalThreats.textContent = animal.threats;
    if (animalImportance) animalImportance.textContent = animal.importance;

    if (animalDetails) animalDetails.hidden = true;

    if (learnMoreBtn) {
      learnMoreBtn.setAttribute("aria-expanded", "false");
    }

    if (expandIcon) expandIcon.textContent = "＋";

    updateDots();
  }

  function updateDots() {
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";

    animals.forEach((animal, index) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.setAttribute("aria-label", "Show " + animal.name);

      if (index === currentIndex) {
        dot.classList.add("active");
        dot.setAttribute("aria-current", "true");
      }

      dot.addEventListener("click", () => showAnimal(index));
      dotsContainer.appendChild(dot);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => showAnimal(currentIndex + 1));
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => showAnimal(currentIndex - 1));
  }

  if (learnMoreBtn && animalDetails) {
    learnMoreBtn.addEventListener("click", () => {
      const willOpen = animalDetails.hidden;
      animalDetails.hidden = !willOpen;

      learnMoreBtn.setAttribute("aria-expanded", String(willOpen));

      if (expandIcon) {
        expandIcon.textContent = willOpen ? "−" : "＋";
      }
    });
  }

  showAnimal(0);
}


// ========================================
// 3. WILDLIFE POPULATION SIMULATOR
// ========================================

const speciesSelect = document.getElementById("speciesSelect");
const forestInput = document.getElementById("forestInput");
const threatInput = document.getElementById("threatInput");
const forestDisplay = document.getElementById("forestDisplay");
const threatDisplay = document.getElementById("threatDisplay");
const runSimulation = document.getElementById("runSimulation");
const simulationOutput = document.getElementById("simulationOutput");

if (
  speciesSelect &&
  forestInput &&
  threatInput &&
  forestDisplay &&
  threatDisplay &&
  runSimulation &&
  simulationOutput
) {
  let populationModule = null;
  let outcomePieChart = null;
  let habitatPieChart = null;

  function destroySimulatorCharts() {
    if (outcomePieChart) {
      outcomePieChart.destroy();
      outcomePieChart = null;
    }

    if (habitatPieChart) {
      habitatPieChart.destroy();
      habitatPieChart = null;
    }
  }

  function renderSimulatorCharts(initialPop, finalPop, forest, threat) {
    destroySimulatorCharts();

    if (typeof Chart !== "function") return;

    const outcomeCanvas = document.getElementById("outcomePieCanvas");
    const habitatCanvas = document.getElementById("habitatPieCanvas");

    if (!outcomeCanvas || !habitatCanvas) return;

    const roundedFinal = Math.max(0, Math.round(finalPop));
    const delta = roundedFinal - initialPop;

    const outcomeLabels = delta < 0
      ? ["Projected Survivors (Yr 10)", "Projected Loss"]
      : ["Initial Baseline", "Net 10-Yr Gain"];

    const outcomeValues = delta < 0
      ? [roundedFinal, Math.abs(delta)]
      : [initialPop, delta];

    const outcomeColors = delta < 0
      ? ["#2e6f40", "#c85a32"]
      : ["#2e6f40", "#5ca469"];

    outcomePieChart = new Chart(outcomeCanvas.getContext("2d"), {
      type: "pie",
      data: {
        labels: outcomeLabels,
        datasets: [{
          data: outcomeValues,
          backgroundColor: outcomeColors,
          borderColor: "#ffffff",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 12,
              padding: 12,
              font: { size: 12 }
            }
          }
        }
      }
    });

    const unprotectedForest = Math.max(0, 100 - forest);

    habitatPieChart = new Chart(habitatCanvas.getContext("2d"), {
      type: "pie",
      data: {
        labels: [
          `Protected Forest (${forest}%)`,
          `Unprotected Area (${unprotectedForest}%)`
        ],
        datasets: [{
          data: [forest, unprotectedForest],
          backgroundColor: ["#245c36", "#d9822b"],
          borderColor: "#ffffff",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              boxWidth: 12,
              padding: 12,
              font: { size: 12 }
            }
          }
        }
      }
    });
  }

  async function initializeSimulator() {
    runSimulation.disabled = true;

    if (typeof createPopulationSimulator !== "function") {
      simulationOutput.innerHTML =
        "<h3>Simulator unavailable</h3>" +
        "<p>WebAssembly could not be loaded. Check the generated files.</p>";
      return;
    }

    try {
      populationModule = await createPopulationSimulator();

      const speciesCount = populationModule._get_species_count();

      if (speciesCount !== animals.length) {
        throw new Error("Species database mismatch.");
      }

      runSimulation.disabled = false;

      simulationOutput.innerHTML =
        "<h3>Ready to explore!</h3>" +
        "<p>Select a species and adjust the environmental conditions.</p>";
    } catch (error) {
      console.error("Simulator initialization failed:", error);

      simulationOutput.innerHTML =
        "<h3>Unable to initialize simulator</h3>" +
        "<p>Please check the WebAssembly files and try again.</p>";

      runSimulation.disabled = true;
    }
  }

  forestInput.addEventListener("input", () => {
    forestDisplay.textContent = forestInput.value + "%";
  });

  threatInput.addEventListener("input", () => {
    threatDisplay.textContent = threatInput.value + "%";
  });

  function executeSimulation() {
    if (!populationModule) {
      simulationOutput.innerHTML =
        "<p>The simulator is still loading. Please wait.</p>";
      return;
    }

    const speciesIndex = Number(speciesSelect.value);
    const forest = Number(forestInput.value);
    const threat = Number(threatInput.value);

    if (
      !Number.isInteger(speciesIndex) ||
      speciesIndex < 0 ||
      speciesIndex >= animals.length
    ) {
      simulationOutput.innerHTML = "<p>Invalid species selection.</p>";
      return;
    }

    const initialPopulation =
      populationModule._get_initial_population(speciesIndex);

    if (initialPopulation < 0) {
      simulationOutput.innerHTML = "<p>Invalid species selection.</p>";
      return;
    }

    let rows = "";

    for (let year = 0; year <= 10; year++) {
      const population = populationModule._get_population_at_year(
        speciesIndex,
        forest,
        threat,
        year
      );

      rows += `
        <tr>
          <td>Year ${year}</td>
          <td>${Math.round(population).toLocaleString()}</td>
        </tr>
      `;
    }

    const finalPopulation = populationModule._get_population_at_year(
      speciesIndex,
      forest,
      threat,
      10
    );

    const roundedFinal = Math.max(0, Math.round(finalPopulation));
    const change = roundedFinal - initialPopulation;

    const changeText = change > 0
      ? "Increase of " + change.toLocaleString()
      : change < 0
        ? "Decrease of " + Math.abs(change).toLocaleString()
        : "No change";

    const changeClass = change > 0
      ? "trend-positive"
      : change < 0
        ? "trend-negative"
        : "trend-neutral";

    simulationOutput.innerHTML = `
      <div class="sim-header">
        <div>
          <h3>${animals[speciesIndex].name}</h3>
          <p class="sim-sci">
            <em>${animals[speciesIndex].scientific}</em>
            · ${animals[speciesIndex].status}
          </p>
        </div>
        <div class="sim-projected-badge">
          <span>10-Yr Projection</span>
          <strong>${roundedFinal.toLocaleString()}</strong>
        </div>
      </div>

      <div class="sim-summary-grid">
        <div class="sim-stat-card">
          <small>Initial Population</small>
          <strong>${initialPopulation.toLocaleString()}</strong>
        </div>
        <div class="sim-stat-card ${changeClass}">
          <small>10-Year Net Change</small>
          <strong>${changeText} individuals</strong>
        </div>
        <div class="sim-stat-card">
          <small>Forest / Threat</small>
          <strong>${forest}% forest · ${threat}% threat</strong>
        </div>
      </div>

      <div class="sim-charts-grid">
        <div class="sim-chart-card">
          <h4>10-Year Population Breakdown</h4>
          <div class="pie-box">
            <canvas id="outcomePieCanvas"></canvas>
          </div>
        </div>
        <div class="sim-chart-card">
          <h4>Forest Protection Split</h4>
          <div class="pie-box">
            <canvas id="habitatPieCanvas"></canvas>
          </div>
        </div>
      </div>

      <h4>10-Year Population Projection</h4>
      <div class="projection-table-wrapper">
        <table class="projection-table">
          <thead>
            <tr><th>Year</th><th>Population</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      <p class="simulation-note">
        Educational mathematical projection based on the selected
        environmental conditions. This is not an actual wildlife
        population census or scientific forecast.
      </p>
    `;

    renderSimulatorCharts(
      initialPopulation,
      finalPopulation,
      forest,
      threat
    );
  }

  runSimulation.addEventListener("click", executeSimulation);
  initializeSimulator();
}


// ========================================
// 4. PLANT GALLERY
// ========================================

const plants = [
  {
    name: "Rafflesia speciosa",
    scientific: "Rafflesia speciosa",
    type: "Flowering parasitic plant",
    habitat: "Tropical forests of Panay",
    description: "A remarkable parasitic plant known for its enormous flower.",
    image: "./images/rafflesia.jpg"
  },
  {
    name: "Cebu Cinnamon",
    scientific: "Cinnamomum cebuense",
    type: "Native tree",
    habitat: "Cebu Island",
    description: "A native Philippine tree associated with the forests of Cebu.",
    image: "./images/cebu-cinnamon.jpg"
  },
    {
    name: "Begonia",
    scientific: "Begonia jurgenneae",
    type: "Flowering plant",
    habitat: "Iloilo and Capiz",
    description: "A flowering plant with lance-shaped leaves, delicate white blooms, and graceful bell shape seed capsules.",
    image: "./images/begonia.jpeg"
  },
  {
    name: "Narra",
    scientific: "Pterocarpus indicus",
    type: "Native tree",
    habitat: "Philippine forests",
    description: "A valuable native tree known for its beautiful wood and ecological importance.",
    image: "./images/narra.jpg"
  }
];

const plantGrid = document.getElementById("plantGrid");

if (plantGrid) {
  plantGrid.innerHTML = plants.map((plant, index) => `
    <article class="plant-card">
      <img src="${plant.image}" alt="${plant.name}">
      <div class="plant-card-content">
        <span class="eyebrow">NATIVE FLORA</span>
        <h3>${plant.name}</h3>
        <p><em>${plant.scientific}</em></p>
        <p>${plant.description}</p>
        <button type="button" class="learn-btn" data-plant="${index}">
          View Information ↗
        </button>
        <div class="plant-details" hidden>
          <p><strong>Type:</strong> ${plant.type}</p>
          <p><strong>Habitat:</strong> ${plant.habitat}</p>
        </div>
      </div>
    </article>
  `).join("");

  plantGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-plant]");
    if (!button) return;

    const details = button.parentElement.querySelector(".plant-details");
    if (!details) return;

    details.hidden = !details.hidden;
    button.textContent = details.hidden
      ? "View Information ↗"
      : "Hide Information";
  });
}

// ========================================
// 5. PLANT IDENTIFICATION AND GROWTH
// ========================================

const identifyBtn = document.getElementById("identifyBtn");
const growBtn = document.getElementById("growBtn");

const leafType = document.getElementById("leafType");
const plantType = document.getElementById("plantType");
const identifyResult = document.getElementById("identifyResult");

const sunlightInput = document.getElementById("sunlight");
const waterInput = document.getElementById("water");
const soilInput = document.getElementById("soil");
const daysInput = document.getElementById("days");
const growthResult = document.getElementById("growthResult");

const sunlightDisplay = document.getElementById("sunlightDisplay");
const waterDisplay = document.getElementById("waterDisplay");
const soilDisplay = document.getElementById("soilDisplay");

let plantModule = null;
let useFallbackPlantLogic = false;

// Matches home.html <select> values:
// leafType: "1" = Large leaves, "2" = Small leaves
// plantType: "5" = Tree, "3" = Flowering plant, "4" = Orchid
const plantLookupByCombo = {
  "1:5": {
    name: "Narra",
    note: "Native Philippine hardwood tree associated with forest ecosystems."
  },
  "1:3": {
    name: "Rafflesia speciosa",
    note: "Distinctive flowering species found in Visayan tropical forests."
  },
  "2:3": {
    name: "Begonia",
    note: "Flowering plant with delicate blooms and forest habitat associations."
  },
  "2:5": {
    name: "Cebu Cinnamon",
    note: "Native tree associated with Philippine forests, including Cebu."
  },
  "1:4": {
    name: "Waling-waling",
    scientific: "Vanda sanderiana",
    habitat: "Philippine forest trees",
    description: "An iconic Philippine orchid species known for its large, vibrant blossoms.",
    image: "./images/rafflesia.jpg",
    note: "Orchid species associated with forest canopy habitats."
  }
};

function findPlantRecord(name) {
  if (Array.isArray(plants)) {
    const found = plants.find(
      p => p.name.toLowerCase() === String(name).toLowerCase()
    );
    if (found) return found;
  }
  return null;
}

function fallbackIdentifyPlant(leaf, type) {
  const key = `${leaf}:${type}`;
  return plantLookupByCombo[key] || null;
}

function fallbackCalculateGrowth(sunlight, water, soil, days) {
  const sunScore = Math.max(0, Math.min(100, sunlight)) / 100;
  const waterScore = Math.max(0, Math.min(100, water)) / 100;
  const soilScore = Math.max(0, Math.min(100, soil)) / 100;
  const combinedFactor = sunScore * 0.35 + waterScore * 0.35 + soilScore * 0.30;
  return combinedFactor * days * 1.5;
}

async function initializePlantTools() {
  if (!identifyBtn && !growBtn) return;

  if (identifyBtn) identifyBtn.disabled = true;
  if (growBtn) growBtn.disabled = true;

  if (typeof createPlantTools !== "function") {
    console.warn(
      "createPlantTools not found; using built-in browser fallback for plant tools."
    );
    useFallbackPlantLogic = true;
    if (identifyBtn) identifyBtn.disabled = false;
    if (growBtn) growBtn.disabled = false;
    return;
  }

  try {
    plantModule = await createPlantTools();
    useFallbackPlantLogic = false;
    console.log("Plant WebAssembly module loaded successfully.");

    if (identifyBtn) identifyBtn.disabled = false;
    if (growBtn) growBtn.disabled = false;
  } catch (error) {
    console.warn(
      "Plant WebAssembly failed to load; falling back to built-in logic:",
      error
    );
    useFallbackPlantLogic = true;

    if (identifyBtn) identifyBtn.disabled = false;
    if (growBtn) growBtn.disabled = false;
  }
}

if (identifyBtn) {
  identifyBtn.addEventListener("click", () => {
    if (!leafType || !plantType || !identifyResult) return;

    if (!plantModule && !useFallbackPlantLogic) {
      identifyResult.innerHTML =
        "<p>Plant module is still loading. Please wait a moment.</p>";
      return;
    }

    const leaf = Number(leafType.value);
    const type = Number(plantType.value);

    if (Number.isNaN(leaf) || Number.isNaN(type)) {
      identifyResult.innerHTML = `
        <h3>Invalid Selection</h3>
        <p>Please choose valid leaf and plant characteristics.</p>
      `;
      return;
    }

    let matchInfo = null;

    if (plantModule && typeof plantModule._identify_plant === "function") {
      const code = plantModule._identify_plant(leaf, type);
      const wasmCodeToName = {
        1: "Narra",
        2: "Rafflesia speciosa",
        3: "Waling-waling",
        4: "Begonia",
        5: "Cebu Cinnamon"
      };
      const matchedName = wasmCodeToName[code];
      if (matchedName) {
        const record = findPlantRecord(matchedName);
        matchInfo = record || {
          name: matchedName,
          note: "Match returned by the plant identification model."
        };
      }
    } else {
      const fallback = fallbackIdentifyPlant(leaf, type);
      if (fallback) {
        const record = findPlantRecord(fallback.name);
        matchInfo = {
          ...fallback,
          ...(record || {})
        };
      }
    }

    if (matchInfo) {
      identifyResult.innerHTML = `
        <h3>Possible Match: ${matchInfo.name}</h3>
        <div class="plant-match-card">
          ${matchInfo.image ? `<img src="${matchInfo.image}" alt="${matchInfo.name}">` : ""}
          <div>
            ${matchInfo.scientific ? `<p><em>${matchInfo.scientific}</em></p>` : ""}
            ${matchInfo.habitat ? `<p><strong>Habitat:</strong> ${matchInfo.habitat}</p>` : ""}
            <p>${matchInfo.description || matchInfo.note}</p>
          </div>
        </div>
        <small>
          Educational characteristic-matching model only; not a scientific
          identification or image-recognition system.
        </small>
      `;
    } else {
      const selectedLeafText = leafType.options[leafType.selectedIndex]?.text || leaf;
      const selectedPlantText = plantType.options[plantType.selectedIndex]?.text || type;

      identifyResult.innerHTML = `
        <h3>No Matching Plant Found</h3>
        <p>
          No match in the current educational dataset for
          <strong>${selectedLeafText}</strong> + <strong>${selectedPlantText}</strong>.
          Try another combination.
        </p>
      `;
    }
  });
}

if (sunlightInput && sunlightDisplay) {
  sunlightInput.addEventListener("input", () => {
    sunlightDisplay.textContent = sunlightInput.value + "%";
  });
}

if (waterInput && waterDisplay) {
  waterInput.addEventListener("input", () => {
    waterDisplay.textContent = waterInput.value + "%";
  });
}

if (soilInput && soilDisplay) {
  soilInput.addEventListener("input", () => {
    soilDisplay.textContent = soilInput.value + "%";
  });
}

if (growBtn) {
  growBtn.addEventListener("click", () => {
    if (
      !sunlightInput ||
      !waterInput ||
      !soilInput ||
      !daysInput ||
      !growthResult
    ) return;

    if (!plantModule && !useFallbackPlantLogic) {
      growthResult.innerHTML =
        "<p>Plant module is still loading. Please wait a moment.</p>";
      return;
    }

    const sunlight = Number(sunlightInput.value);
    const water = Number(waterInput.value);
    const soil = Number(soilInput.value);
    const days = Number(daysInput.value);

    if (!Number.isInteger(days) || days < 0 || days > 365) {
      growthResult.innerHTML = `
        <h3>Invalid Simulation Period</h3>
        <p>Please enter a whole number between 0 and 365 days.</p>
      `;
      return;
    }

    const growth =
      plantModule && typeof plantModule._calculate_growth === "function"
        ? plantModule._calculate_growth(sunlight, water, soil, days)
        : fallbackCalculateGrowth(sunlight, water, soil, days);

    growthResult.innerHTML = `
      <h3>Plant Growth Result</h3>
      <div class="growth-value">${Number(growth).toFixed(2)}</div>
      <h4>Growth Points</h4>
      <p>Simulation Period: ${days} days</p>
      <p>
        Sunlight: ${sunlight}%<br>
        Water: ${water}%<br>
        Soil Quality: ${soil}%
      </p>
      <small>
        Growth Points are educational model results, not actual plant height
        or growth in centimeters.
      </small>
    `;
  });
}

initializePlantTools();

// PLANT IDENTIFICATION

if (identifyBtn) {
  identifyBtn.addEventListener("click", () => {

    if (!plantModule) {
      if (identifyResult) {
        identifyResult.textContent =
          "Plant module is still loading. Please wait.";
      }
      return;
    }

    if (!leafType || !plantType || !identifyResult) return;

    const leaf = Number(leafType.value);
    const type = Number(plantType.value);

    const result = plantModule._identify_plant(leaf, type);

    // These names correspond to the three return values
    // of the existing plants.c identification function.
    const names = {
      1: "Narra",
      2: "Rafflesia speciosa",
      3: "Waling-waling"
    };

    if (names[result]) {
      identifyResult.innerHTML = `
        <h3>Possible Match: ${names[result]}</h3>
        <p>
          This result is based on the selected plant
          characteristics in the educational model.
        </p>
        <small>
          This is not a scientific identification or
          image-recognition system.
        </small>
      `;
    } else {
      identifyResult.innerHTML = `
        <h3>No Matching Plant Found</h3>
        <p>
          The selected characteristics do not match
          the combinations in the current database.
        </p>
      `;
    }
  });
}


// UPDATE PLANT GROWTH SLIDER LABELS

if (sunlightInput && sunlightDisplay) {
  sunlightInput.addEventListener("input", () => {
    sunlightDisplay.textContent = sunlightInput.value + "%";
  });
}

if (waterInput && waterDisplay) {
  waterInput.addEventListener("input", () => {
    waterDisplay.textContent = waterInput.value + "%";
  });
}

if (soilInput && soilDisplay) {
  soilInput.addEventListener("input", () => {
    soilDisplay.textContent = soilInput.value + "%";
  });
}


// PLANT GROWTH SIMULATOR

if (growBtn) {
  growBtn.addEventListener("click", () => {

    if (!plantModule) {
      if (growthResult) {
        growthResult.textContent =
          "Plant module is still loading. Please wait.";
      }
      return;
    }

    if (
      !sunlightInput ||
      !waterInput ||
      !soilInput ||
      !daysInput ||
      !growthResult
    ) return;

    const sunlight = Number(sunlightInput.value);
    const water = Number(waterInput.value);
    const soil = Number(soilInput.value);
    const days = Number(daysInput.value);

    if (
      !Number.isInteger(days) ||
      days < 0 ||
      days > 365
    ) {
      growthResult.innerHTML = `
        <h3>Invalid Simulation Period</h3>
        <p>Please enter a whole number between 0 and 365 days.</p>
      `;
      return;
    }

    const growth = plantModule._calculate_growth(
      sunlight,
      water,
      soil,
      days
    );

    growthResult.innerHTML = `
      <h3>Plant Growth Result</h3>

      <div class="growth-value">
        ${growth.toFixed(2)}
      </div>

      <h4>Growth Points</h4>

      <p>Simulation Period: ${days} days</p>

      <p>
        Sunlight: ${sunlight}%<br>
        Water: ${water}%<br>
        Soil Quality: ${soil}%
      </p>

      <small>
        Growth Points are educational model results,
        not actual plant height or growth in centimeters.
      </small>
    `;
  });
}


// INITIALIZE THE PLANT MODULE ONLY ONCE

initializePlantTools();


// ========================================
// 6. HOMEPAGE WILDLIFE CAROUSEL
// ========================================

const homepageCarousel = document.getElementById("wildlifeCarousel");

if (homepageCarousel) {
  const slides = homepageCarousel.querySelectorAll(".carousel-slide");
  const dots = homepageCarousel.querySelectorAll(".carousel-dot");

  if (!slides.length || slides.length !== dots.length) {
    console.error("Homepage carousel slides and indicators do not match.");
  } else {
    let currentSlide = 0;
    let autoSlide = null;
    let isPaused = false;

    const interval = 5000;

    function showSlide(index) {
      slides[currentSlide].classList.remove("active");
      dots[currentSlide].classList.remove("active");
      dots[currentSlide].removeAttribute("aria-current");

      currentSlide = (index + slides.length) % slides.length;

      slides[currentSlide].classList.add("active");
      dots[currentSlide].classList.add("active");
      dots[currentSlide].setAttribute("aria-current", "true");
    }

    function stopAutoSlide() {
      if (autoSlide !== null) {
        clearInterval(autoSlide);
        autoSlide = null;
      }
    }

    function startAutoSlide() {
      stopAutoSlide();

      if (isPaused || document.hidden) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      autoSlide = setInterval(() => {
        showSlide(currentSlide + 1);
      }, interval);
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startAutoSlide();
      });
    });

    homepageCarousel.addEventListener("mouseenter", () => {
      isPaused = true;
      stopAutoSlide();
    });

    homepageCarousel.addEventListener("mouseleave", () => {
      isPaused = false;
      startAutoSlide();
    });

    homepageCarousel.addEventListener("focusin", () => {
      isPaused = true;
      stopAutoSlide();
    });

    homepageCarousel.addEventListener("focusout", event => {
      if (!homepageCarousel.contains(event.relatedTarget)) {
        isPaused = false;
        startAutoSlide();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAutoSlide();
      } else {
        startAutoSlide();
      }
    });

    startAutoSlide();
  }
}
