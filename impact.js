
/* WildVisayas Impact Dashboard interactions */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // MOBILE NAVIGATION
  const menuButton = $("#menuToggle");
  const nav = $("#mainNav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    $$("a", nav).forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  // ANIMATED COUNTERS
  const counters = $$(".count-up");

  const animateCounter = el => {
    if (el.dataset.done === "true") return;

    el.dataset.done = "true";

    const target = Number(el.dataset.target || 0);
    const start = performance.now();
    const duration = 850;

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      el.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach(counter => observer.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  // CHART CONFIGURATION
  const forest = "#294b38";
  const orange = "#c77c4d";
  const sage = "#a8b99e";
  const muted = "#68766b";
  const grid = "rgba(41,75,56,.10)";

  const trendCanvas = $("#trendChart");
  const habitatCanvas = $("#habitatChart");

  const trendFallback = $("#trendFallback");
  const habitatFallback = $("#habitatFallback");

  let trendChart = null;

  // CHECK CHART.JS
  if (typeof window.Chart === "undefined") {
    if (trendFallback) trendFallback.style.display = "block";
    if (habitatFallback) habitatFallback.style.display = "block";
  } else {

    Chart.defaults.font.family = '"DM Sans", sans-serif';
    Chart.defaults.color = muted;

    // ILLUSTRATIVE DATA ONLY
    const trendSets = {
      6: {
        labels: ["2021", "2022", "2023", "2024", "2025", "2026"],
        values: [78, 74, 76, 68, 64, 59]
      },
      3: {
        labels: ["2024", "2025", "2026"],
        values: [68, 64, 59]
      }
    };

    // HABITAT PRESSURE LINE CHART
    if (trendCanvas) {
      trendChart = new Chart(trendCanvas, {
        type: "line",

        data: {
          labels: trendSets[6].labels,

          datasets: [{
            label: "Illustrative pressure index",
            data: trendSets[6].values,

            borderColor: forest,
            backgroundColor: "rgba(168,185,158,.28)",

            borderWidth: 3,
            fill: true,
            tension: 0.35,

            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: orange,
            pointBorderColor: "#fff",
            pointBorderWidth: 2
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          interaction: {
            intersect: false,
            mode: "index"
          },

          plugins: {
            legend: {
              display: false
            },

            tooltip: {
              callbacks: {
                label: context =>
                  ` Example index: ${context.parsed.y} / 100 (illustrative)`
              }
            }
          },

          scales: {
            y: {
              min: 0,
              max: 100,

              title: {
                display: true,
                text: "Example index (0–100)",
                font: { size: 10 }
              },

              grid: { color: grid },

              ticks: {
                stepSize: 25,
                font: { size: 10 }
              }
            },

            x: {
              grid: { display: false },
              ticks: { font: { size: 10 } }
            }
          }
        }
      });

      if (trendFallback) {
        trendFallback.style.display = "none";
      }
    }

    // CHART PERIOD SELECTOR
    const range = $("#trendRange");

    if (range && trendChart) {
      range.addEventListener("change", () => {
        const selected = trendSets[range.value] || trendSets[6];

        trendChart.data.labels = selected.labels;
        trendChart.data.datasets[0].data = selected.values;

        trendChart.update();
      });
    }

    // HABITAT DOUGHNUT CHART
    if (habitatCanvas) {
      new Chart(habitatCanvas, {
        type: "doughnut",

        data: {
          labels: [
            "Native forests",
            "Freshwater",
            "Coastal habitats",
            "Marine ecosystems"
          ],

          datasets: [{
            data: [25, 25, 25, 25],

            backgroundColor: [
              forest,
              sage,
              orange,
              "#d8dfce"
            ],

            borderColor: "#fff",
            borderWidth: 4,
            hoverOffset: 7
          }]
        },

        options: {
          responsive: true,
          maintainAspectRatio: false,

          cutout: "67%",

          plugins: {
            legend: {
              position: "bottom",

              labels: {
                usePointStyle: true,
                pointStyle: "circle",
                padding: 15,
                boxWidth: 7,
                font: { size: 10 }
              }
            },

            tooltip: {
              callbacks: {
                label: context =>
                  ` ${context.label}: conceptual category (equal sample share)`
              }
            }
          }
        }
      });

      if (habitatFallback) {
        habitatFallback.style.display = "none";
      }
    }
  }

  // CONSERVATION ACTION CHECKLIST
  const STORAGE_KEY = "wildvisayas-impact-actions-v1";

  const checkboxes = $$("#actionList input[type='checkbox']");

  const progressNumber = $("#progressNumber");
  const ringNumber = $("#ringNumber");
  const ring = $("#progressRing");

  const updateProgress = () => {
    const total = checkboxes.length;

    const completed = checkboxes.filter(
      box => box.checked
    ).length;

    const percent = total
      ? Math.round((completed / total) * 100)
      : 0;

    if (progressNumber) {
      progressNumber.textContent = `${percent}%`;
    }

    if (ringNumber) {
      ringNumber.textContent = `${percent}%`;
    }

    if (ring) {
      ring.style.background =
        `conic-gradient(#e1bd94 ${percent * 3.6}deg, rgba(255,255,255,.16) ${percent * 3.6}deg)`;
    }

    // SAVE CHECKLIST PROGRESS
    try {
      const state = Object.fromEntries(
        checkboxes.map(box => [
          box.dataset.action,
          box.checked
        ])
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
      );
    } catch (error) {
      // Dashboard remains usable if storage is unavailable.
    }
  };

  // LOAD SAVED CHECKLIST PROGRESS
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    checkboxes.forEach(box => {
      box.checked = saved[box.dataset.action] === true;
    });

  } catch (error) {
    // Start with an empty checklist.
  }

  checkboxes.forEach(box => {
    box.addEventListener("change", updateProgress);
  });

  updateProgress();

  // RESET CHECKLIST BUTTON
  const resetButton = $("#resetActions");

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      checkboxes.forEach(box => {
        box.checked = false;
      });

      updateProgress();
    });
  }

})();
