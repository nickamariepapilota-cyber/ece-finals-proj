
#include <emscripten.h>
#include <math.h>

// PLANT IDENTIFICATION
// Characteristics:
// 1 = Large leaves
// 2 = Small leaves
// 3 = Flowering plant
// 4 = Orchid
// 5 = Tree

EMSCRIPTEN_KEEPALIVE
int identify_plant(int leaf_type, int plant_type) {

    if (leaf_type == 1 && plant_type == 5)
        return 1; // Philippine Teak

    if (leaf_type == 2 && plant_type == 3)
        return 2; // Rafflesia

    if (leaf_type == 2 && plant_type == 4)
        return 3; // Waling-waling

    return 0; // No matching plant
}

// PLANT GROWTH SIMULATOR
// Inputs are percentages from 0 to 100.

EMSCRIPTEN_KEEPALIVE
double calculate_growth(
    int sunlight,
    int water,
    int soil_quality,
    int days
) {
    if (sunlight < 0) sunlight = 0;
    if (sunlight > 100) sunlight = 100;

    if (water < 0) water = 0;
    if (water > 100) water = 100;

    if (soil_quality < 0) soil_quality = 0;
    if (soil_quality > 100) soil_quality = 100;

    if (days < 0) days = 0;
    if (days > 365) days = 365;

    double conditions =
        (sunlight + water + soil_quality) / 3.0;

    double growth = 0.0;

    for (int i = 0; i < days; i++) {
        growth += conditions / 100.0 * 0.5;
    }

    return growth;
}
