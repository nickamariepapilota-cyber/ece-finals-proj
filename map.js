const species = [
      {
        id: 'tarsier', name: 'Philippine Tarsier', scientific: 'Carlito syrichta', type: 'animal', emoji: '🐒',
        island: 'Bohol', location: 'Bohol Island', coords: [9.75, 124.15], status: 'Endangered', statusClass: 'endangered',
        habitat: 'Forest and secondary woodland with dense vegetation.',
        description: 'A small, nocturnal primate known for its very large eyes and ability to leap between branches. It depends on healthy forest habitats and can be disturbed by habitat loss and human activity.',
        threats: 'Forest loss, habitat fragmentation, and disturbance from tourism or capture.',
        help: 'Protect forest habitats, observe wildlife quietly from a respectful distance, and never capture or handle wild tarsiers.'
      },
      {
        id: 'warty-pig', name: 'Visayan Warty Pig', scientific: 'Sus cebifrons', type: 'animal', emoji: '🐗',
        island: 'Negros', location: 'Negros and Panay (historical/native range)', coords: [10.45, 123.05], status: 'Critically Endangered', statusClass: 'critical',
        habitat: 'Forest, woodland, and areas with dense ground vegetation.',
        description: 'A wild pig native to the Visayas. Males have distinctive facial warts and a mane. Remaining populations are threatened by the loss and fragmentation of suitable habitat.',
        threats: 'Deforestation, hunting, and competition or interbreeding with introduced domestic pigs.',
        help: 'Support forest protection, report illegal wildlife hunting to appropriate authorities, and avoid buying products made from threatened wildlife.'
      },
      {
        id: 'spotted-deer', name: 'Visayan Spotted Deer', scientific: 'Rusa alfredi', type: 'animal', emoji: '🦌',
        island: 'Panay', location: 'Panay and Negros', coords: [11.15, 122.55], status: 'Endangered', statusClass: 'endangered',
        habitat: 'Lowland and montane forests, including areas with dense cover.',
        description: 'A small deer native to the Western Visayas. Its coat has pale spots, especially noticeable in younger animals. It needs connected forest habitat to find food and shelter.',
        threats: 'Habitat destruction, fragmentation, and hunting.',
        help: 'Help protect remaining forests and support responsible conservation programs in the Western Visayas.'
      },
      {
        id: 'bleeding-heart', name: 'Negros Bleeding-heart', scientific: 'Gallicolumba keayi', type: 'animal', emoji: '🕊️',
        island: 'Negros', location: 'Negros Island', coords: [10.55, 123.15], status: 'Critically Endangered', statusClass: 'critical',
        habitat: 'Lowland and foothill forests.',
        description: 'A shy ground-dwelling forest pigeon named for the reddish mark on its breast. It is threatened by the loss of the forest habitat it depends on.',
        threats: 'Severe forest loss and hunting.',
        help: 'Protect native forest, avoid disturbing wild birds, and support habitat restoration.'
      },
      {
        id: 'eagle', name: 'Philippine Eagle', scientific: 'Pithecophaga jefferyi', type: 'animal', emoji: '🦅',
        island: 'Samar', location: 'Large forest areas in Samar (regional records)', coords: [11.75, 125.05], status: 'Critically Endangered', statusClass: 'critical',
        habitat: 'Large, relatively undisturbed tropical forests.',
        description: 'One of the world’s largest and most powerful forest eagles. It requires extensive forest areas and is highly sensitive to habitat loss and persecution.',
        threats: 'Deforestation, habitat fragmentation, and human-caused mortality.',
        help: 'Support forest conservation and report wildlife crime to the proper authorities. Do not approach nests or share sensitive nest locations.'
      },
      {
        id: 'cebu-flowerpecker', name: 'Cebu Flowerpecker', scientific: 'Dicaeum quadricolor', type: 'animal', emoji: '🐦',
        island: 'Cebu', location: 'Remaining forest patches in Cebu', coords: [10.45, 123.85], status: 'Critically Endangered', statusClass: 'critical',
        habitat: 'Native forest patches and suitable wooded habitats.',
        description: 'A tiny bird endemic to Cebu. Its survival is closely linked to the protection and restoration of the island’s remaining native forest.',
        threats: 'Loss and fragmentation of native forest.',
        help: 'Protect remaining native trees, plant appropriate native species, and support habitat restoration.'
      },
      {
        id: 'rafflesia', name: 'Rafflesia', scientific: 'Rafflesia speciosa', type: 'plant', emoji: '🌺',
        island: 'Panay', location: 'Panay Island', coords: [11.05, 122.25], status: 'Threatened', statusClass: 'vulnerable',
        habitat: 'Forest habitats; it is a parasitic plant associated with host vines.',
        description: 'A remarkable flower known for its large bloom. Rafflesia species have specialised life cycles and depend on suitable forest conditions and host plants.',
        threats: 'Habitat disturbance and damage to host plants and flowering sites.',
        help: 'Do not pick, dig up, or damage wild plants. Visit known sites only with authorised local guides and follow conservation rules.'
      },
      {
        id: 'cebu-cinnamon', name: 'Cebu Cinnamon', scientific: 'Cinnamomum cebuense', type: 'plant', emoji: '🌳',
        island: 'Cebu', location: 'Cebu Island', coords: [10.55, 123.9], status: 'Critically Endangered', statusClass: 'critical',
        habitat: 'Native forest habitat in Cebu; confirm individual locality details with current botanical sources.',
        description: 'A rare tree native to Cebu. Its restricted distribution makes the protection of remaining natural vegetation especially important.',
        threats: 'Loss and degradation of native forest habitat.',
        help: 'Protect remaining native forest and avoid collecting wild seedlings, seeds, or plant material without proper permission.'
      }
    ];

    const map = L.map('visayasMap', { scrollWheelZoom: false }).setView([10.85, 123.65], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);

    const markerById = {};
    const markersLayer = L.featureGroup().addTo(map);
    const list = document.getElementById('speciesList');
    const detail = document.getElementById('speciesDetail');
    const searchInput = document.getElementById('speciesSearch');
    const typeFilter = document.getElementById('typeFilter');
    const islandFilter = document.getElementById('islandFilter');
    let selectedId = null;

    function markerIcon(item) {
      return L.divIcon({
        className: '',
        html: `<div class="map-marker ${item.type}">${item.type === 'plant' ? '🌿' : '🐾'}</div>`,
        iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -17]
      });
    }

    function statusClass(item) { return item.statusClass || 'other'; }

    function showDetail(item) {
      selectedId = item.id;
      document.querySelectorAll('.species-item').forEach(el => el.classList.toggle('active', el.dataset.id === item.id));
      detail.innerHTML = `
        <div class="detail-hero">
          <div class="detail-emoji">${item.emoji}</div>
          <div><h3>${item.name}</h3><p class="latin">${item.scientific}</p></div>
        </div>
        <span class="status ${statusClass(item)}">${item.status}</span>
        <p>${item.description}</p>
        <div class="detail-meta">
          <div class="meta-row"><span>Type</span><strong>${item.type === 'plant' ? 'Native plant' : 'Wild animal'}</strong></div>
          <div class="meta-row"><span>Island / area</span><strong>${item.location}</strong></div>
          <div class="meta-row"><span>Habitat</span><strong>${item.habitat}</strong></div>
        </div>
        <div class="detail-label">Main threats</div><p>${item.threats}</p>
        <div class="detail-label">How you can help</div><div class="action-tip">${item.help}</div>
      `;
      const marker = markerById[item.id];
      if (marker) {
        map.setView(marker.getLatLng(), Math.max(map.getZoom(), 8), { animate: true });
        marker.openPopup();
      }
    }

    function renderList() {
      const term = searchInput.value.trim().toLowerCase();
      const type = typeFilter.value;
      const island = islandFilter.value;
      const filtered = species.filter(item => {
        const matchesText = [item.name, item.scientific, item.island, item.location, item.habitat].join(' ').toLowerCase().includes(term);
        return matchesText && (type === 'all' || item.type === type) && (island === 'all' || item.island === island);
      });
      document.getElementById('resultCount').textContent = `${filtered.length} result${filtered.length === 1 ? '' : 's'}`;
      list.innerHTML = '';
      if (!filtered.length) {
        list.innerHTML = '<div class="empty">No species found. Try another search or filter.</div>';
      } else {
        filtered.forEach(item => {
          const button = document.createElement('button');
          button.type = 'button'; button.className = `species-item${selectedId === item.id ? ' active' : ''}`; button.dataset.id = item.id;
          button.innerHTML = `<span class="species-emoji">${item.emoji}</span><span><span class="species-name">${item.name}</span><span class="species-scientific">${item.scientific}</span></span><span class="status ${statusClass(item)}">${item.status}</span>`;
          button.addEventListener('click', () => showDetail(item));
          list.appendChild(button);
        });
      }
      markersLayer.clearLayers();
      filtered.forEach(item => {
        const marker = L.marker(item.coords, { icon: markerIcon(item) }).addTo(markersLayer);
        marker.bindPopup(`<strong>${item.name}</strong><br><em>${item.scientific}</em><br>${item.island}<br><button class="popup-button" type="button" onclick="selectSpecies('${item.id}')">View details</button>`);
        marker.on('click', () => showDetail(item));
        markerById[item.id] = marker;
      });
    }

    window.selectSpecies = function(id) {
      const item = species.find(entry => entry.id === id);
      if (item) showDetail(item);
    };

    [searchInput, typeFilter, islandFilter].forEach(control => control.addEventListener('input', renderList));
    document.getElementById('speciesCount').textContent = species.length;
    document.getElementById('animalCount').textContent = species.filter(item => item.type === 'animal').length;
    document.getElementById('plantCount').textContent = species.filter(item => item.type === 'plant').length;
    renderList();
