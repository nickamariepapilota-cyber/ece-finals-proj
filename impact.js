
/* ==================================================
   WILDVISAYAS — CONSERVATION IMPACT DASHBOARD
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const dashboard = document.getElementById("impact-dashboard");

    if (!dashboard) return;


    /* ==============================================
       1. ANIMATED COUNTERS
    ============================================== */

    const counters = dashboard.querySelectorAll(".impact-counter");

    let countersStarted = false;

    function animateCounters() {

        if (countersStarted) return;

        countersStarted = true;

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);

            if (!Number.isFinite(target)) return;

            const duration = 1300;
            const startTime = performance.now();

            function update(currentTime) {

                const elapsed = currentTime - startTime;

                const progress = Math.min(elapsed / duration, 1);

                // Smooth ease-out animation
                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.round(target * eased);

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(update);

        });
    }


    /* ==============================================
       2. START COUNTERS WHEN VISIBLE
    ============================================== */

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounters();

                    counterObserver.disconnect();

                }

            });

        }, {
            threshold: 0.25
        });

        counterObserver.observe(dashboard);

    } else {

        animateCounters();

    }


    /* ==============================================
       3. CHECK CHART.JS
    ============================================== */

    if (typeof Chart === "undefined") {

        dashboard.querySelectorAll(".impact-chart-container, .impact-doughnut-wrap")
            .forEach(container => {

                container.innerHTML = `
                    <div style="
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        height:100%;
                        min-height:180px;
                        padding:20px;
                        color:#7c887b;
                        text-align:center;
                        font-size:13px;
                        line-height:1.7;
                    ">
                        Charts could not load.
                        Please check your internet connection
                        and Chart.js script.
                    </div>
                `;

            });

        return;
    }


    /* ==============================================
       4. GLOBAL CHART SETTINGS
    ============================================== */

    Chart.defaults.font.family = "inherit";

    Chart.defaults.color = "#7c887b";

    Chart.defaults.plugins.tooltip.backgroundColor = "#294b37";

    Chart.defaults.plugins.tooltip.titleColor = "#ffffff";

    Chart.defaults.plugins.tooltip.bodyColor = "#edf2e7";

    Chart.defaults.plugins.tooltip.padding = 12;

    Chart.defaults.plugins.tooltip.cornerRadius = 8;


    /* ==============================================
       5. EDUCATIONAL RESOURCES BAR CHART
    ============================================== */

    const resourcesCanvas = document.getElementById(
        "impactResourcesChart"
    );

    if (resourcesCanvas) {

        new Chart(resourcesCanvas, {

            type: "bar",

            data: {

                labels: [
                    "Wildlife",
                    "Flora",
                    "Map Areas",
                    "Learning Tools"
                ],

                datasets: [{

                    label: "Number of resources",

                    data: [7, 4, 7, 2],

                    backgroundColor: [
                        "#527b55",
                        "#a8bd91",
                        "#78966c",
                        "#c7d4a5"
                    ],

                    borderRadius: 6,

                    borderSkipped: false,

                    maxBarThickness: 48

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                animation: {
                    duration: 1200,
                    easing: "easeOutQuart"
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            label: context => {
                                return ` ${context.parsed.y} resources`;
                            }

                        }

                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        suggestedMax: 8,

                        ticks: {
                            precision: 0,
                            stepSize: 2,
                            padding: 10
                        },

                        grid: {
                            color: "#edf0e8",
                            drawBorder: false
                        },

                        border: {
                            display: false
                        }

                    },

                    x: {

                        grid: {
                            display: false
                        },

                        border: {
                            display: false
                        },

                        ticks: {
                            maxRotation: 0,
                            minRotation: 0,
                            font: {
                                size: 10
                            }
                        }

                    }

                }

            }

        });

    }


    /* ==============================================
       6. WILDLIFE AND FLORA DOUGHNUT CHART
    ============================================== */

    const collectionCanvas = document.getElementById(
        "impactCollectionChart"
    );

    if (collectionCanvas) {

        new Chart(collectionCanvas, {

            type: "doughnut",

            data: {

                labels: [
                    "Wildlife Profiles",
                    "Flora Profiles"
                ],

                datasets: [{

                    data: [7, 4],

                    backgroundColor: [
                        "#527b55",
                        "#c5d29c"
                    ],

                    borderColor: "#fffefa",

                    borderWidth: 5,

                    hoverOffset: 7

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "76%",

                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1200
                },

                plugins: {

                    legend: {
                        display: false
                    },

                    tooltip: {

                        callbacks: {

                            label: context => {
                                return ` ${context.label}: ${context.raw}`;
                            }

                        }

                    }

                }

            }

        });

    }

});
