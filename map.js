  // WildVisayas interactive biodiversity map. Locations are broad educational regions,
    // not precise wildlife sightings or sensitive species coordinates.
    document.addEventListener('DOMContentLoaded', function () {
        const mapElement = document.getElementById('wildvisayasMap');
        if (!mapElement || typeof L === 'undefined') return;

        const areas = [
            {id:'panay',name:'Panay Island',lat:11.12,lng:122.48,icon:'🦌',habitat:'Forest & mountain',category:['forest','endemic'],
             description:'Panay’s remaining forests are important habitat for distinctive Visayan wildlife and native plants. Protecting connected forest areas helps species survive.',
             species:[['🦌','Visayan spotted deer','A rare Visayan mammal associated with remaining forest habitat.'],['🐗','Visayan warty pig','An endemic wild pig threatened by habitat loss and hunting.'],['🌺','Rafflesia speciosa','A remarkable parasitic flowering plant recorded from Panay.']]},
            {id:'negros',name:'Negros Island',lat:10.45,lng:123.05,icon:'🕊️',habitat:'Forest & mountain',category:['forest','endemic'],
             description:'Negros has important remaining mountain forests. These habitats support unique birds and other wildlife, making forest protection especially valuable.',
             species:[['🕊️','Negros bleeding-heart dove','A forest bird endemic to Negros and Panay.'],['🐗','Visayan warty pig','Native wildlife that depends on suitable natural habitat.'],['🌳','Native dipterocarp trees','Forest trees that help maintain habitat structure.']]},
            {id:'cebu',name:'Cebu Island',lat:10.38,lng:123.78,icon:'🌿',habitat:'Forest & mountain',category:['forest','endemic'],
             description:'Cebu’s remaining natural habitats are fragmented, so restoring native vegetation and protecting forest patches are important conservation priorities.',
             species:[['🐦','Cebu flowerpecker','A critically endangered bird associated with Cebu’s remaining native forest.'],['🌳','Native forest trees','Indigenous trees provide food, shelter, and nesting places.'],['🦋','Native pollinators','Insects help support flowering plants and healthy ecosystems.']]},
            {id:'bohol',name:'Bohol Island',lat:9.88,lng:124.18,icon:'🐒',habitat:'Forest & mountain',category:['forest'],
             description:'Bohol’s forest landscapes and protected natural areas support wildlife, including the Philippine tarsier. Responsible tourism can help reduce pressure on habitats.',
             species:[['🐒','Philippine tarsier','A small nocturnal primate that needs suitable forest and woodland habitat.'],['🦅','Philippine eagle','A native forest raptor whose conservation depends on large, healthy habitats.'],['🌱','Native understory plants','Smaller plants support insects and help maintain forest conditions.']]},
            {id:'samar',name:'Samar Island',lat:11.55,lng:125.05,icon:'🌳',habitat:'Forest & mountain',category:['forest'],
             description:'Samar contains extensive forest landscapes and limestone habitats. Protecting these ecosystems helps conserve native plants, birds, and other wildlife.',
             species:[['🦜','Samar hornbill','A hornbill native to parts of the central and eastern Philippines.'],['🦅','Philippine eagle','A large forest raptor found in several Philippine islands.'],['🌿','Native forest flora','Forest plants help stabilize soil and sustain wildlife.']]},
            {id:'leyte',name:'Leyte Island',lat:10.82,lng:124.85,icon:'🦋',habitat:'Forest & coastal',category:['forest','coastal'],
             description:'Leyte includes upland forests, rivers, and coastal ecosystems. Conservation across these connected habitats benefits both terrestrial and marine life.',
             species:[['🦅','Philippine eagle','A native raptor dependent on large forest habitats.'],['🌴','Native coastal vegetation','Coastal plants help protect shorelines and provide habitat.'],['🐢','Sea turtles','Marine wildlife that depends on healthy nesting beaches and waters.']]},
            {id:'guimaras',name:'Guimaras Island',lat:10.58,lng:122.59,icon:'🐢',habitat:'Coastal & marine',category:['coastal'],
             description:'Guimaras’ coastal environments include mangroves, seagrass, and coral reef ecosystems. These habitats support marine biodiversity and help protect shorelines.',
             species:[['🐢','Sea turtles','Marine reptiles that use coastal waters and, in some places, sandy nesting beaches.'],['🌱','Mangroves','Coastal trees that shelter juvenile fish and reduce wave energy.'],['🪸','Coral reef life','Reefs provide habitat for many marine species.']]}
        ];

        const map = L.map(mapElement, {scrollWheelZoom:false, zoomControl:true}).setView([10.72,123.55], 7);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom:18,
            attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        const markers = new Map();
        const markerLayer = L.featureGroup().addTo(map);
        const nameEl = document.getElementById('wvAreaName');
        const descEl = document.getElementById('wvAreaDescription');
        const listEl = document.getElementById('wvAreaSpeciesList');
        const searchEl = document.getElementById('wvMapSearchInput');
        const filterButtons = Array.from(document.querySelectorAll('.wv-filter-btn'));
        let activeFilter = 'all';
        let selectedId = null;

        function makeIcon(emoji) {
            return L.divIcon({className:'',html:'<div class="wv-leaflet-pin"><span>'+emoji+'</span></div>',iconSize:[42,48],iconAnchor:[21,43],popupAnchor:[0,-40]});
        }
        function matches(area, query) {
            const text = [area.name,area.habitat,area.description,...area.species.flat()].join(' ').toLowerCase();
            const queryMatch = !query || text.includes(query.toLowerCase());
            const filterMatch = activeFilter === 'all' || area.category.includes(activeFilter) || (activeFilter === 'endemic' && area.category.includes('endemic'));
            return queryMatch && filterMatch;
        }
        function selectArea(area, zoom) {
            selectedId = area.id;
            nameEl.textContent = area.name;
            descEl.textContent = area.description;
            listEl.innerHTML = '';
            area.species.forEach(function (item) {
                const card = document.createElement('div');
                card.className = 'wv-species-item';
                const emoji = document.createElement('span'); emoji.className = 'wv-species-emoji'; emoji.textContent = item[0];
                const copy = document.createElement('div');
                const title = document.createElement('strong'); title.textContent = item[1];
                const note = document.createElement('small'); note.textContent = item[2];
                copy.append(title,note); card.append(emoji,copy); listEl.appendChild(card);
            });
            const tag = document.createElement('span'); tag.className='wv-map-tag'; tag.textContent=area.habitat.toUpperCase(); listEl.appendChild(tag);
            if (zoom) map.flyTo([area.lat,area.lng], 8, {duration:.65});
            const marker = markers.get(area.id); if (marker) marker.openPopup();
        }
        function renderMarkers() {
            markerLayer.clearLayers(); markers.clear();
            const query = searchEl.value.trim();
            const visible = areas.filter(area => matches(area, query));
            visible.forEach(function (area) {
                const marker = L.marker([area.lat,area.lng], {icon:makeIcon(area.icon), title:area.name, alt:area.name});
                marker.bindPopup('<strong>'+area.name+'</strong><br><span>'+area.habitat+'</span>');
                marker.on('click', function () { selectArea(area, false); });
                marker.addTo(markerLayer); markers.set(area.id, marker);
            });
            if (selectedId && !visible.some(area => area.id === selectedId)) {
                nameEl.textContent='No matching area selected';
                descEl.textContent='Try another search or choose a different filter to explore more of the Visayas.';
                listEl.innerHTML='<div class="wv-map-empty">No area matches your current search.</div>';
                selectedId=null;
            }
            if (visible.length && !selectedId) {
                nameEl.textContent='Explore the Visayas';
                descEl.textContent='Choose a marker to discover general habitat notes and examples of native wildlife and plants in that island region.';
                listEl.innerHTML='<div class="wv-map-empty">'+visible.length+' areas match your selection. Tap a map pin to learn more.</div>';
            }
            if (!visible.length) {
                nameEl.textContent='No areas found';
                descEl.textContent='Try searching for an island such as Panay, Negros, Cebu, Bohol, Samar, Leyte, or Guimaras.';
                listEl.innerHTML='<div class="wv-map-empty">No matching areas. Clear your search or select “All Areas”.</div>';
            }
        }
        filterButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                activeFilter = button.dataset.filter;
                filterButtons.forEach(btn => { const active=btn===button; btn.classList.toggle('is-active',active); btn.setAttribute('aria-pressed',String(active)); });
                selectedId=null; renderMarkers();
            });
        });
        searchEl.addEventListener('input', function () { selectedId=null; renderMarkers(); });
        renderMarkers();
        const bounds = L.latLngBounds(areas.map(area => [area.lat,area.lng]));
        map.fitBounds(bounds.pad(.18));
        window.addEventListener('load', function () { setTimeout(() => map.invalidateSize(), 250); });
    });
