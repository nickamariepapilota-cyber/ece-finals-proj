
document.addEventListener('DOMContentLoaded', function () {

    const mapElement = document.getElementById('wildvisayasMap');

    if (!mapElement || typeof L === 'undefined') return;

    /* =========================================
       ANIMAL DATABASE
    ========================================= */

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
        },
        
        
        {
            name: "Irrawaddy Dolphin",
            scientific: "Orcaella brevirostris",
            status: "ENDANGERED",
            type: "Marine mammal",
            habitat: "Shallow coastal waters and estuaries of the Iloilo–Guimaras Strait",
            description: "A rare coastal dolphin recognized by its rounded forehead and lack of a distinct beak. The small population in the Iloilo–Guimaras Strait faces serious conservation challenges, including fishing interactions and habitat disturbance.",
            threats: "Fishing interactions, accidental entanglement, vessel activity, and habitat disturbance.",
            importance: "As a marine predator, it contributes to the ecological balance of coastal waters.",
            image: "images/irrawaddy-dolphin.jpeg"
        },
{
    name: "Hawksbill Sea Turtle",
    scientific: "Eretmochelys imbricata",
    status: "CRITICALLY ENDANGERED",
    type: "Marine reptile",
    habitat: "Coral reefs, shallow coastal waters, and nesting beaches around Guimaras",
    description: "A critically endangered marine turtle recognized by its pointed, bird-like beak and patterned shell. Documented nesting records in Lawi, Guimaras highlight the importance of protecting coastal nesting habitats.",
    threats: "Illegal collection, accidental capture in fishing gear, marine pollution, and destruction of nesting habitats.",
    importance: "It helps maintain healthy coral reef ecosystems by feeding on certain reef organisms, including sponges.",
    image: "images/hawksbill-turtle.jpeg"
}
    

    ];

    /* =========================================
       PLANT DATABASE
    ========================================= */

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
        },
        
        {
            name: "Banana Bush",
            scientific: "Tabernaemontana pandacaqui",
            type: "Native flowering shrub",
            habitat: "Forest margins, thickets, limestone areas, and open habitats across the Philippines, including documented localities throughout the Visayas",
            description: "A widespread Philippine-native shrub with glossy green leaves, milky sap, and distinctive paired fruits. Also known as Pandakaki, it occurs across many Philippine islands.",
            image: "./images/banana-bush.jpeg"
        },
        {
            name: "Katmon",
            scientific: "Dillenia philippinensis",
            type: "Evergreen flowering tree",
            habitat: "Lowland and medium-elevation forests in the Philippines, with documented Visayan records from Panay, Cebu, Guimaras, Leyte, and Samar",
            description: "A Philippine-endemic tree recognized by its large glossy leaves and attractive white flowers with prominent yellow stamens. Its sour, fleshy fruits are traditionally used in Filipino food preparations.",
            image: "./images/katmon.jpeg"
        },
        {
            name: "Philippine Ground Orchid",
            scientific: "Spathoglottis plicata",
            type: "Terrestrial flowering orchid",
            habitat: "Moist grasslands, forest margins, and open areas throughout the Philippines, including Panay, Negros, Cebu, and other Visayan islands",
            description: "A hardy terrestrial orchid recognized by its pleated green leaves and clusters of vibrant purple to pink flowers. Unlike epiphytic orchids, it grows directly in the soil and is commonly cultivated as an ornamental plant.",
            image: "./images/ground-orchid.jpeg"
        },
        {
            name: "Wallis Giant Orchid",
            scientific: "Grammatophyllum wallisii",
            type: "Critically endangered epiphytic orchid",
            habitat: "Humid lowland forests of Samar and Leyte, growing on large trees",
            description: "A spectacular Philippine-native orchid known for its enormous clusters of yellow flowers marked with brown spots and its long, cane-like pseudobulbs. It is listed as Critically Endangered under the Philippine national threatened-species list.",
            image: "./images/wallis-giant-orchid.jpeg"
        },

        {
            name: "Gapas-gapas",
            scientific: "Camptostemon philippinensis",
            type: "Endangered mangrove tree",
            habitat: "Mangrove forests and tidal wetlands, including documented localities in Tacloban City, Leyte",
            description: "A rare Philippine-native mangrove tree that grows in coastal wetlands and tidal channels. It is classified as Endangered under DENR Administrative Order No. 2017-11. Protecting its mangrove habitat is important for coastal biodiversity.",
            image: "./images/gapas-gapas.jpeg"
        }
    ];


/* =========================================
   ISLAND / REGION DATABASE
   VERIFIED SPECIES DISTRIBUTION
========================================= */

const areas = [
    {
        id: 'panay',
        name: 'Panay Island',
        lat: 11.12,
        lng: 122.48,
        icon: '🦌',
        habitat: 'Forest & mountain',
        category: ['forest', 'endemic'],

        animalNames: [
            'Visayan Hornbill',
            'Visayan Spotted Deer',
            'Visayan Warty Pig',
            'Dulungan (Rufous-headed Hornbill)',
            'Panay Monitor Lizard / Mabitang'
        ],

        plantNames: [
            'Rafflesia speciosa',
            'Begonia',
            'Narra',
            'Philippine Dillenia',
            'Philippine Ground Orchid',
            'Banana Bush'
        ],

        description: "Panay Island contains important remaining forest habitats that support highly threatened Visayan wildlife and endemic plants, including the Panay Monitor Lizard, Rafflesia speciosa, and Begonia jurgenneae."
    },

    {
        id: 'negros',
        name: 'Negros Island',
        lat: 10.45,
        lng: 123.05,
        icon: '🕊️',
        habitat: 'Forest & mountain',
        category: ['forest', 'endemic'],

        animalNames: [
            'Visayan Hornbill',
            'Visayan Spotted Deer',
            'Visayan Warty Pig',
            'Negros Bleeding-heart Dove'
        ],

        plantNames: [
            'Rafflesia speciosa',
            'Philippine Ground Orchid'
            'Banana Bush'
        ],

        description: "Negros Island contains important remaining mountain forests that support endangered endemic wildlife, including the Negros Bleeding-heart Dove, Visayan Spotted Deer, and Visayan Warty Pig."
    },

    {
        id: 'cebu',
        name: 'Cebu Island',
        lat: 10.38,
        lng: 123.78,
        icon: '🌿',
        habitat: 'Forest & mountain',
        category: ['forest', 'endemic'],

        animalNames: [],

        plantNames: [
            'Cebu Cinnamon',
            'Philippine Dillenia'
            'Banana Bush'
        ],

        description: "Cebu's remaining forest and limestone habitats support distinctive native flora, including the endangered Cebu Cinnamon, an endemic tree found naturally on Cebu Island."
    },

    {
        id: 'bohol',
        name: 'Bohol Island',
        lat: 9.88,
        lng: 124.18,
        icon: '🐒',
        habitat: 'Forest & mountain',
        category: ['forest'],

        animalNames: [
            'Philippine Tarsier'
        ],

        plantNames: [
            'Philippine Ground Orchid'
            'Banana Bush'
        ],

        description: "Bohol's forest landscapes support the Philippine Tarsier and native terrestrial orchids. Protecting natural vegetation helps maintain suitable habitats for its wildlife."
    },

    {
        id: 'samar',
        name: 'Samar Island',
        lat: 11.55,
        lng: 125.05,
        icon: '🌳',
        habitat: 'Forest & mountain',
        category: ['forest'],

        animalNames: [
            'Philippine Tarsier'
        ],

        plantNames: [
            'Philippine Ground Orchid',
            'Wallis Giant Orchid'
        ],

        description: "Samar's extensive forest landscapes and limestone habitats provide important environments for native wildlife, including the Philippine Tarsier, and native ground orchids."
    },

    {
        id: 'leyte',
        name: 'Leyte Island',
        lat: 10.82,
        lng: 124.85,
        icon: '🦋',
        habitat: 'Forest & coastal',
        category: ['forest', 'coastal'],

        animalNames: [
            'Philippine Tarsier'
        ],

        plantNames: [
            'Philippine Dillenia',
            'Philippine Ground Orchid'
            'Banana Bush'
            'Wallis Giant Orchid',
            'Gapas-gapas'
        ],

        description: "Leyte's tropical forests and natural landscapes support the Philippine Tarsier and native flowering plants, including Katmon and terrestrial orchids."
    },

    
    {
        id: 'guimaras',
        name: 'Guimaras Island',
        lat: 10.58,
        lng: 122.59,
        icon: '🐬',
        habitat: 'Marine & coastal',
        category: ['coastal', 'marine', 'endemic'],

        animalNames: [
            'Irrawaddy Dolphin',
            'Hawksbill Sea Turtle'
        ],

        plantNames: [
            'Philippine Dillenia'
        ],

        description: "Guimaras Island supports important coastal and marine ecosystems. The Iloilo–Guimaras Strait provides habitat for the critically threatened local population of Irrawaddy Dolphins, while its coastal nesting beaches support Hawksbill Sea Turtles. Its mangroves, seagrass beds, and coral reefs are essential to maintaining marine biodiversity."
    }

];


    /* =========================================
       CREATE SPECIES DETAILS MODAL
    ========================================= */

    function createModal() {

        const modal = document.createElement('div');
        modal.className = 'wv-modal';
        modal.id = 'wvSpeciesModal';
        modal.setAttribute('aria-hidden', 'true');

        modal.innerHTML = `
            <div class="wv-modal-overlay"></div>

            <div class="wv-modal-content"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="wvModalTitle">

                <button class="wv-modal-close"
                        type="button"
                        aria-label="Close details">
                    &times;
                </button>

                <div class="wv-modal-image-wrap">
                    <img class="wv-modal-image"
                         alt="Species photograph">
                </div>

                <div class="wv-modal-body">

                    <span class="wv-modal-status"></span>

                    <h2 class="wv-modal-title"
                        id="wvModalTitle"></h2>

                    <p class="wv-modal-scientific"></p>

                    <div class="wv-modal-section">
                        <h3>Description</h3>
                        <p data-field="description"></p>
                    </div>

                    <div class="wv-modal-section">
                        <h3>Habitat</h3>
                        <p data-field="habitat"></p>
                    </div>

                    <div class="wv-modal-section">
                        <h3>Threats</h3>
                        <p data-field="threats"></p>
                    </div>

                    <div class="wv-modal-section">
                        <h3>Ecological Importance</h3>
                        <p data-field="importance"></p>
                    </div>

                </div>
            </div>
        `;

        document.body.appendChild(modal);

        return {
            element: modal,
            overlay: modal.querySelector('.wv-modal-overlay'),
            content: modal.querySelector('.wv-modal-content'),
            close: modal.querySelector('.wv-modal-close'),
            image: modal.querySelector('.wv-modal-image'),
            status: modal.querySelector('.wv-modal-status'),
            title: modal.querySelector('.wv-modal-title'),
            scientific: modal.querySelector('.wv-modal-scientific'),
            description: modal.querySelector('[data-field="description"]'),
            habitat: modal.querySelector('[data-field="habitat"]'),
            threats: modal.querySelector('[data-field="threats"]'),
            importance: modal.querySelector('[data-field="importance"]')
        };
    }

    const modal = createModal();

    let previousFocus = null;

    function openSpeciesModal(species, type) {

        previousFocus = document.activeElement;

        modal.title.textContent = species.name || 'Species Details';
        modal.scientific.textContent = species.scientific || '';

        modal.status.textContent =
            type === 'animal'
                ? species.status || 'WILDLIFE'
                : species.type || 'NATIVE PLANT';

        modal.description.textContent =
            species.description || 'Information coming soon.';

        modal.habitat.textContent =
            species.habitat || 'Information coming soon.';

        modal.threats.textContent =
            type === 'animal'
                ? species.threats || 'Information coming soon.'
                : species.threats || 'Specific threats are not yet documented in this database.';

        modal.importance.textContent =
            type === 'animal'
                ? species.importance || 'Information coming soon.'
                : species.importance || 'Native plants contribute to biodiversity and support healthy ecosystems.';

        modal.image.onerror = function () {
            this.style.display = 'none';
        };

        modal.image.onload = function () {
            this.style.display = 'block';
        };

        modal.image.alt = 'Photograph of ' + species.name;
        modal.image.src = species.image || '';

        if (!species.image) {
            modal.image.style.display = 'none';
        }

        modal.element.classList.add('is-open');
        modal.element.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

        modal.close.focus();
    }

    function closeSpeciesModal() {

        modal.element.classList.remove('is-open');
        modal.element.setAttribute('aria-hidden', 'true');

        document.body.style.overflow = '';

        if (previousFocus && typeof previousFocus.focus === 'function') {
            previousFocus.focus();
        }

    }

    modal.close.addEventListener('click', closeSpeciesModal);

    modal.overlay.addEventListener('click', closeSpeciesModal);

    document.addEventListener('keydown', function (event) {

        if (event.key === 'Escape' &&
            modal.element.classList.contains('is-open')) {

            closeSpeciesModal();

        }

        if (event.key === 'Tab' &&
            modal.element.classList.contains('is-open')) {

            const focusable = modal.content.querySelectorAll(
                'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }

        }

    });

    /* =========================================
       MAP INITIALIZATION
    ========================================= */

    const map = L.map(mapElement, {
        scrollWheelZoom: false,
        zoomControl: true
    }).setView([10.72, 123.55], 7);

    L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
            maxZoom: 18,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    ).addTo(map);

    const markers = new Map();
    const markerLayer = L.featureGroup().addTo(map);

    /* =========================================
       HTML ELEMENT REFERENCES
    ========================================= */

    const nameEl = document.getElementById('wvAreaName');
    const descEl = document.getElementById('wvAreaDescription');
    const listEl = document.getElementById('wvAreaSpeciesList');
    const searchEl = document.getElementById('wvMapSearchInput');

    const filterButtons = Array.from(
        document.querySelectorAll('.wv-filter-btn')
    );

    if (!nameEl || !descEl || !listEl || !searchEl) {
        console.error('WildVisayas map panel elements are missing.');
        return;
    }

    let activeFilter = 'all';
    let selectedId = null;

    /* =========================================
       HELPER FUNCTIONS
    ========================================= */

    function makeIcon(emoji) {

        return L.divIcon({
            className: '',
            html: '<div class="wv-leaflet-pin"><span>' + emoji + '</span></div>',
            iconSize: [42, 48],
            iconAnchor: [21, 43],
            popupAnchor: [0, -40]
        });

    }

    function getAreaAnimals(area) {

        return animals.filter(animal =>
            area.animalNames.includes(animal.name)
        );

    }

    function getAreaPlants(area) {

        return plants.filter(plant =>
            area.plantNames.includes(plant.name)
        );

    }

    function matches(area, query) {

        const areaAnimals = getAreaAnimals(area);
        const areaPlants = getAreaPlants(area);

        const animalText = areaAnimals.map(animal => [
            animal.name,
            animal.scientific,
            animal.status,
            animal.description,
            animal.habitat,
            animal.threats,
            animal.importance
        ].join(' '));

        const plantText = areaPlants.map(plant => [
            plant.name,
            plant.scientific,
            plant.type,
            plant.habitat,
            plant.description
        ].join(' '));

        const searchableText = [
            area.name,
            area.habitat,
            area.description,
            ...animalText,
            ...plantText
        ].join(' ').toLowerCase();

        const queryMatch =
            !query || searchableText.includes(query.toLowerCase());

        let filterMatch = true;

        if (activeFilter === 'forest' || activeFilter === 'coastal') {
            filterMatch = area.category.includes(activeFilter);
        }

        if (activeFilter === 'endemic') {
            filterMatch = area.category.includes('endemic');
        }

        if (activeFilter === 'wildlife') {
            filterMatch = areaAnimals.length > 0;
        }

        if (activeFilter === 'plants') {
            filterMatch = areaPlants.length > 0;
        }

        return queryMatch && filterMatch;

    }

    /* =========================================
       DISPLAY SPECIES CARD
    ========================================= */

    function createSpeciesCard(emoji, name, subtitle, species, type) {

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'wv-species-item';
        card.setAttribute('aria-label', 'View details for ' + name);

        const icon = document.createElement('span');
        icon.className = 'wv-species-emoji';
        icon.textContent = emoji;

        const copy = document.createElement('span');
        copy.className = 'wv-species-copy';

        const title = document.createElement('strong');
        title.textContent = name;

        const note = document.createElement('small');
        note.textContent = subtitle;

        const action = document.createElement('span');
        action.className = 'wv-species-action';
        action.textContent = 'View details →';

        copy.append(title, note, action);
        card.append(icon, copy);

        card.addEventListener('click', function () {
            openSpeciesModal(species, type);
        });

        return card;

    }

    /* =========================================
       SELECT ISLAND
    ========================================= */

    function selectArea(area, zoom) {

        selectedId = area.id;

        nameEl.textContent = area.name;
        descEl.textContent = area.description;

        listEl.innerHTML = '';

        const areaAnimals = getAreaAnimals(area);
        const areaPlants = getAreaPlants(area);

        if (areaAnimals.length) {

            const heading = document.createElement('strong');
            heading.className = 'wv-list-heading';
            heading.textContent = 'WILDLIFE';

            listEl.appendChild(heading);

            areaAnimals.forEach(function (animal) {

                const card = createSpeciesCard(
                    '🦋',
                    animal.name,
                    animal.scientific + ' • ' + animal.status,
                    animal,
                    'animal'
                );

                listEl.appendChild(card);

            });

        }

        if (areaPlants.length) {

            const heading = document.createElement('strong');
            heading.className = 'wv-list-heading';
            heading.textContent = 'NATIVE PLANTS';

            listEl.appendChild(heading);

            areaPlants.forEach(function (plant) {

                const card = createSpeciesCard(
                    '🌱',
                    plant.name,
                    plant.scientific + ' • ' + plant.type,
                    plant,
                    'plant'
                );

                listEl.appendChild(card);

            });

        }

        if (!areaAnimals.length && !areaPlants.length) {

            const empty = document.createElement('div');
            empty.className = 'wv-map-empty';
            empty.textContent = 'No species from the current database are assigned to this island yet.';

            listEl.appendChild(empty);

        }

        const tag = document.createElement('span');
        tag.className = 'wv-map-tag';
        tag.textContent = area.habitat.toUpperCase();

        listEl.appendChild(tag);

        if (zoom) {

            map.flyTo(
                [area.lat, area.lng],
                8,
                { duration: .65 }
            );

        }

        const marker = markers.get(area.id);

        if (marker) marker.openPopup();

    }

    /* =========================================
       RENDER MAP MARKERS
    ========================================= */

    function renderMarkers() {

        markerLayer.clearLayers();
        markers.clear();

        const query = searchEl.value.trim();

        const visible = areas.filter(area =>
            matches(area, query)
        );

        visible.forEach(function (area) {

            const marker = L.marker(
                [area.lat, area.lng],
                {
                    icon: makeIcon(area.icon),
                    title: area.name,
                    alt: area.name
                }
            );

            marker.bindPopup(
                '<strong>' + area.name + '</strong><br><span>' +
                area.habitat + '</span>'
            );

            marker.on('click', function () {
                selectArea(area, false);
            });

            marker.addTo(markerLayer);

            markers.set(area.id, marker);

        });

        if (selectedId && !visible.some(area =>
            area.id === selectedId
        )) {

            nameEl.textContent = 'No matching area selected';

            descEl.textContent =
                'Try another search or choose a different filter to explore more of the Visayas.';

            listEl.innerHTML =
                '<div class="wv-map-empty">No area matches your current search.</div>';

            selectedId = null;

        }

        if (visible.length && !selectedId) {

            nameEl.textContent = 'Explore the Visayas';

            descEl.textContent =
                'Choose a marker to discover native wildlife, plants, and conservation information from each island region.';

            listEl.innerHTML =
                '<div class="wv-map-empty">' +
                visible.length +
                ' areas match your selection. Tap a map pin to learn more.' +
                '</div>';

        }

        if (!visible.length) {

            nameEl.textContent = 'No areas found';

            descEl.textContent =
                'Try searching for an island, animal, plant, or scientific name.';

            listEl.innerHTML =
                '<div class="wv-map-empty">No matching areas. Clear your search or select All Areas.</div>';

        }

    }

    /* =========================================
       FILTER BUTTONS
    ========================================= */

    filterButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            activeFilter = button.dataset.filter;

            filterButtons.forEach(function (btn) {

                const active = btn === button;

                btn.classList.toggle('is-active', active);

                btn.setAttribute(
                    'aria-pressed',
                    String(active)
                );

            });

            selectedId = null;

            renderMarkers();

        });

    });

    /* =========================================
       SEARCH
    ========================================= */

    searchEl.addEventListener('input', function () {

        selectedId = null;

        renderMarkers();

    });

    /* =========================================
       INITIALIZE MAP
    ========================================= */

    renderMarkers();

    const bounds = L.latLngBounds(
        areas.map(area => [area.lat, area.lng])
    );

    map.fitBounds(bounds.pad(.18));

    window.addEventListener('load', function () {

        setTimeout(function () {
            map.invalidateSize();
        }, 250);

    });

});

