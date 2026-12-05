(() => {
    const mapElement = document.getElementById("wildvisayasMap");
    if (!mapElement || typeof L === "undefined") return;

    // Educational island-level references only.
    const species = [
        {
            id: "tarsier",
            name: "Philippine Tarsier",
            scientific: "Carlito syrichta",
            type: "animal",
            emoji: "🐒",
            island: "Bohol",
            location: "Bohol Island",
            coords: [9.75, 124.15],
            status: "Endangered",
            statusClass: "endangered",
            habitat: "Forest and secondary woodland with dense vegetation.",
            description: "A small, nocturnal primate known for its very large eyes and ability to leap between branches. It depends on healthy forest habitats and can be disturbed by habitat loss and human activity.",
            threats: "Forest loss, habitat fragmentation, and disturbance from tourism or capture.",
            help: "Protect forest habitats, observe wildlife quietly from a respectful distance, and never capture or handle wild tarsiers."
        },
        {
            id: "warty-pig",
            name: "Visayan Warty Pig",
            scientific: "Sus cebifrons",
            type: "animal",
            emoji: "🐗",
            island: "Negros",
            location: "Negros and Panay (historical/native range)",
            coords: [10.45, 123.05],
            status: "Critically Endangered",
            statusClass: "critical",
            habitat: "Forest, woodland, and areas with dense ground vegetation.",
            description: "A wild pig native to the Visayas. Males have distinctive facial warts and a mane. Remaining populations are threatened by the loss and fragmentation of suitable habitat.",
            threats: "Deforestation, hunting, and competition or interbreeding with introduced domestic pigs.",
            help: "Support forest protection, report illegal wildlife hunting to appropriate authorities, and avoid buying products made from threatened wildlife."
        },
        {
            id: "spotted-deer",
            name: "Visayan Spotted Deer",
            scientific: "Rusa alfredi",
            type: "animal",
            emoji: "🦌",
            island: "Panay",
            location: "Panay and Negros",
            coords: [11.15, 122.55],
            status: "Endangered",
            statusClass: "endangered",
            habitat: "Lowland and montane forests, including areas with dense cover.",
            description: "A small deer native to the Western Visayas. Its coat has pale spots, especially noticeable in younger animals. It needs connected forest habitat to find food and shelter.",
            threats: "Habitat destruction, fragmentation, and hunting.",
            help: "Help protect remaining forests and support responsible conservation programs in the Western Visayas."
        },
        {
            id: "bleeding-heart",
            name: "Negros Bleeding-heart",
            scientific: "Gallicolumba keayi",
            type: "animal",
            emoji: "🕊️",
            island: "Negros",
            location: "Negros Island",
            coords: [10.55, 123.15],
            status: "Critically Endangered",
            statusClass: "critical",
            habitat: "Lowland and foothill forests.",
            description: "A shy ground-dwelling forest pigeon named for the reddish mark on its breast. It is threatened by the loss of the forest habitat it depends on.",
            threats: "Severe forest loss and hunting.",
            help: "Protect native forest, avoid disturbing wild birds, and support habitat restoration."
        },
        {
            id: "eagle",
            name: "Philippine Eagle",
            scientific: "Pithecophaga jefferyi",
            type: "animal",
            emoji: "🦅",
            island: "Samar",
            location: "Large forest areas in Samar (regional records)",
            coords: [11.75, 125.05],
            status: "Critically Endangered",
            statusClass: "critical",
            habitat: "Large, relatively undisturbed tropical forests.",
            description: "One of the world’s largest and most powerful forest eagles. It requires extensive forest areas and is highly sensitive to habitat loss and persecution.",
            threats: "Deforestation, habitat fragmentation, and human-caused mortality.",
            help: "Support forest conservation and report wildlife crime to the proper authorities. Do not approach nests or share sensitive nest locations."
        },
        {
            id: "cebu-flowerpecker",
            name: "Cebu Flowerpecker",
            scientific: "Dicaeum quadricolor",
            type: "animal",
            emoji: "🐦",
            island: "Cebu",
            location: "Remaining forest patches in Cebu",
            coords: [10.45, 123.85],
            status: "Critically Endangered",
            statusClass: "critical",
            habitat: "Native forest patches and suitable wooded habitats.",
            description: "A tiny bird endemic to Cebu. Its survival is closely linked to the protection and restoration of the island’s remaining native forest.",
            threats: "Loss and fragmentation of native forest.",
            help: "Protect remaining native trees, plant appropriate native species, and support habitat restoration."
        },
        {
            id: "rafflesia",
            name: "Rafflesia",
            scientific: "Rafflesia speciosa",
            type: "plant",
            emoji: "🌺",
            island: "Panay",
            location: "Panay Island",
            coords: [11.05, 122.25],
            status: "Threatened",
            statusClass: "vulnerable",
            habitat: "Forest habitats; it is a parasitic plant associated with host vines.",
            description: "A remarkable flower known for its large bloom. Rafflesia species have specialised life cycles and depend on suitable forest conditions and host plants.",
            threats: "Habitat disturbance and damage to host plants and flowering sites.",
            help: "Do not pick, dig up, or damage wild plants. Visit known sites only with authorised local guides and follow conservation rules."
        },
        {
            id: "cebu-cinnamon",
            name: "Cebu Cinnamon",
            scientific: "Cinnamomum cebuense",
            type: "plant",
            emoji: "🌳",
            island: "Cebu",
            location: "Cebu Island",
            coords: [10.55, 123.9],
            status: "Critically Endangered",
            statusClass: "critical",
            habitat: "Native forest habitat in Cebu; confirm individual locality details with current botanical sources.",
            description: "A rare tree native to Cebu. Its restricted distribution makes the protection of remaining natural vegetation especially important.",
            threats: "Loss and degradation of native forest habitat.",
            help: "Protect remaining native forest and avoid collecting wild seedlings, seeds, or plant material without proper permission."
        }
    ];

    const map = L.map("wildvisayasMap", { scrollWheelZoom: false }).setView([10.85, 123.65], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);

    const markerById = {};
    const markersLayer = L.featureGroup().addTo(map);
    const searchInput = document.getElementById("wvMapSearch");
    const filterButtons = document.querySelectorAll(".wv-filter-btn");
    const panelTitle = document.getElementById("wvMapPanelTitle");
    const panelIntro = document.getElementById("wvMapPanelIntro");
    const resultsContainer = document.getElementById("wvMapResults");

    let activeFilter = "all";
    let searchQuery = "";
    let selectedId = null;

    function escapeHtml(value) {
        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function markerIcon(item) {
        const iconSymbol = item.type === "plant" ? "🌿" : "🐾";
        return L.divIcon({
            className: "",
            html: `<div class="wv-map-marker ${escapeHtml(item.type)}">${iconSymbol}</div>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17],
            popupAnchor: [0, -17]
        });
    }

    function showDetail(item, focusMap = true) {
        if (!item || !resultsContainer) return;
        selectedId = item.id;

        if (panelTitle) {
            panelTitle.textContent = `${item.emoji} ${item.name}`;
        }
        if (panelIntro) {
            panelIntro.innerHTML = `<em>${escapeHtml(item.scientific)}</em> · ${escapeHtml(item.location)}`;
        }

        resultsContainer.innerHTML = `
            <article class="wv-species-card wv-species-detail">
                <span class="wv-species-meta">${escapeHtml(item.island)} · ${escapeHtml(item.status)}</span>
                <p>${escapeHtml(item.description)}</p>
                <p><strong>Type:</strong> ${item.type === "plant" ? "Native plant" : "Wild animal"}</p>
                <p><strong>Habitat:</strong> ${escapeHtml(item.habitat)}</p>
                <p><strong>Main threats:</strong> ${escapeHtml(item.threats)}</p>
                <p><strong>How you can help:</strong> ${escapeHtml(item.help)}</p>
            </article>
        `;

        const marker = markerById[item.id];
        if (marker && focusMap) {
            map.setView(marker.getLatLng(), Math.max(map.getZoom(), 8), { animate: true });
            marker.openPopup();
        }
    }

    function renderResults(items, headingText) {
        if (!resultsContainer) return;

        if (panelTitle) {
            panelTitle.textContent = headingText;
        }
        if (panelIntro) {
            panelIntro.textContent = items.length
                ? "Select a species below or click a marker on the map to read its details."
                : "No matching records found for your current filter or search.";
        }

        if (!items.length) {
            resultsContainer.innerHTML = `<p class="wv-map-empty">Try another island or species name.</p>`;
            return;
        }

        resultsContainer.innerHTML = items.map((item) => {
            const isSelected = selectedId === item.id ? " is-selected" : "";
            return `
                <button type="button" class="wv-species-card wv-species-select${isSelected}" data-species-id="${escapeHtml(item.id)}">
                    <span class="wv-species-meta">${escapeHtml(item.island)} · ${escapeHtml(item.status)}</span>
                    <h4>${escapeHtml(item.emoji)} ${escapeHtml(item.name)}</h4>
                    <p><em>${escapeHtml(item.scientific)}</em></p>
                    <p><strong>Habitat:</strong> ${escapeHtml(item.habitat)}</p>
                </button>
            `;
        }).join("");

        resultsContainer.querySelectorAll("[data-species-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const match = species.find((entry) => entry.id === btn.dataset.speciesId);
                if (match) showDetail(match, true);
            });
        });
    }

    function updateMap() {
        markersLayer.clearLayers();
        Object.keys(markerById).forEach((key) => delete markerById[key]);

        const q = searchQuery.trim().toLowerCase();

        const filtered = species.filter((item) => {
            const matchesType = activeFilter === "all" || item.type === activeFilter;
            const matchesText = !q || [
                item.name,
                item.scientific,
                item.island,
                item.location,
                item.habitat,
                item.status
            ].join(" ").toLowerCase().includes(q);
            return matchesType && matchesText;
        });

        filtered.forEach((item) => {
            const marker = L.marker(item.coords, { icon: markerIcon(item) }).addTo(markersLayer);
            marker.bindPopup(
                `<strong>${escapeHtml(item.emoji)} ${escapeHtml(item.name)}</strong><br>` +
                `<em>${escapeHtml(item.scientific)}</em><br>` +
                `${escapeHtml(item.island)}<br>` +
                `<button class="wv-popup-button" type="button" data-popup-species="${escapeHtml(item.id)}">View details</button>`
            );

            marker.on("popupopen", (e) => {
                const popupBtn = e.popup.getElement()?.querySelector("[data-popup-species]");
                if (popupBtn) {
                    popupBtn.addEventListener("click", () => {
                        showDetail(item, false);
                    }, { once: true });
                }
            });

            marker.on("click", () => {
                showDetail(item, false);
            });

            markerById[item.id] = marker;
        });

        const heading = q
            ? `Search: "${searchInput ? searchInput.value.trim() : q}"`
            : "Explore the Visayas";

        renderResults(filtered, heading);
    }

    window.selectSpecies = function (id) {
        const item = species.find((entry) => entry.id === id);
        if (item) showDetail(item, true);
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            activeFilter = btn.dataset.filter || "all";
            selectedId = null;
            updateMap();
        });
    });

    searchInput?.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        selectedId = null;
        updateMap();
    });

    updateMap();
})();
