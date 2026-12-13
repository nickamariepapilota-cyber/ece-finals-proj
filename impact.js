
/* =====================================
   WILDVISAYAS IMPACT DASHBOARD
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.querySelector("#impact-dashboard");

    if (!dashboard) return;

    // ANIMATED STATISTICS
    const counters = dashboard.querySelectorAll(".impact-counter");

    function animateCounters() {
        counters.forEach(counter => {
            if (counter.dataset.animated === "true") return;

            counter.dataset.animated = "true";

            const target = Number(counter.dataset.target);
            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(target * eased);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // START COUNTERS WHEN DASHBOARD IS VISIBLE
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.2 });

        observer.observe(dashboard);
    } else {
        animateCounters();
    }

    // CHECK CHART.JS
    if (typeof Chart === "undefined") {
        dashboard.querySelectorAll(".impact-chart-wrapper").forEach(wrapper => {
            wrapper.innerHTML =
                "<p>Charts are unavailable. Please check your internet connection and Chart.js script.</p>";
        });
        return;
    }

    // HABITAT TREND CHART
    const habitatCanvas = document.getElementById("habitatChart");

    if (habitatCanvas) {
        new Chart(habitatCanvas, {
            type: "line",

            data: {
                labels: ["2021", "2022", "2023", "2024", "2025", "2026"],

                datasets: [{
                    label: "Illustrative Habitat Index",
                    data: [85, 78, 82, 70, 75, 80],

                    borderColor: "#5d895e",
                    backgroundColor: "rgba(93, 137, 94, 0.13)",

                    fill: true,
                    tension: 0.4,

                    pointBackgroundColor: "#426b45",
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        display: true,
                        position: "bottom"
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: "#edf0e8"
                        }
                    },

                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // SPECIES STATUS CHART
    const speciesCanvas = document.getElementById("speciesChart");

    if (speciesCanvas) {
        new Chart(speciesCanvas, {
            type: "doughnut",

            data: {
                labels: [
                    "Illustrative Category A",
                    "Illustrative Category B",
                    "Illustrative Category C"
                ],

                datasets: [{
                    data: [45, 30, 25],

                    backgroundColor: [
                        "#527d50",
                        "#a6bd83",
                        "#e4bd79"
                    ],

                    borderWidth: 3,
                    borderColor: "#ffffff",
                    hoverOffset: 10
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                cutout: "65%",

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });
    }

});
