// Vietnamien : le générateur est maintenant commun à toutes les langues (format des sources en tête de histoire_expand.js).
process.argv.splice(2, 0, 'vi');
require('./histoire_expand.js');
