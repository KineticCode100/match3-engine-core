/**
 * CRITICAL MATRIX CONFIGURATION PROFILE
 * Professionals use this file to balance game mechanics instantly.
 */
const Match3Config = {
    // Grid Dimensions
    gridRows: 10,
    gridCols: 10,
    
    // Gameplay Settings
    totalGemTypes: 5,         // Options: 3 to 6 (Higher numbers increase difficulty)
    baseMatchScore: 10,       // Points awarded per matched gem
    gravitySpeed: 0.25,       // Easing physics constant (Lower = slower drop, Higher = faster snap)
    cascadeDelay: 400,        // Milliseconds to pause before validating secondary combo chains
    
    // Visual Effects Switchboard
    enableScreenShake: true,  // Toggle violent kinetic viewport motion on large combos
    particleCount: 12,        // Amount of particle debris spawned per gem detonation
    particleGravity: 0.25,    // Downward drag force applied to explosion dust
    
    // Theme Palette Configurations
    themes: {
        1: { base: '#ff2a6d', light: '#ff6699', dark: '#b3003b', shape: 'diamond' },   // Ruby
        2: { base: '#05ff62', light: '#66ff99', dark: '#00b33c', shape: 'emerald' },   // Emerald
        3: { base: '#00f0ff', light: '#66f5ff', dark: '#00a3b3', shape: 'sapphire' },  // Sapphire
        4: { base: '#ffdf00', light: '#ffeb66', dark: '#b39c00', shape: 'topaz' },     // Topaz
        5: { base: '#b026ff', light: '#d180ff', dark: '#7000b3', shape: 'amethyst' }  // Amethyst
    }
};

// Export the configuration if used in modular Node/ES6 professional environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Match3Config;
}