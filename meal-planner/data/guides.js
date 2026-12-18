/*
 * Built-in ingredient guides, by store item id. See lib/guides.js for the format.
 * `names` lets a guide attach to an item you added yourself (matched on its name or words).
 * Your own guides (made or edited in Prices & pantry → Guide) are saved by the app and win over these.
 */
(function (root) {
  const GUIDES = {
    chayote: {
      names: ['chayote', 'chayotes', 'chayote squash', 'choko', 'chokos', 'christophene', 'mirliton', 'mirlitons'],
      source: 'Chayotes: Resources (printed sheet, photo added 17 Dec 2026)',
      sections: [
        { kind: 'select', label: 'Mature chayotes', text: 'Look for chayotes that are firm, heavy and plump, with few grooves or channels. Look for chayotes without blemishes that are firm to the touch. Darker-coloured chayotes suggest maturity. Avoid chayotes that show signs of shrinking or germination (seed bulging or emerging at the base).' },
        { kind: 'select', label: 'Young chayotes', text: 'Look for chayotes that are small and light in colour. They should be skinny in shape and have a thin skin.' },
        { kind: 'store', label: '', text: 'Store chayotes in a plastic bag or airtight container in the crisper drawer, not below 50 °F – the cool and constant temperature will help slow the maturity of the fruit, while the plastic bag or container will keep the humidity high and prevent moisture loss. They last up to 30 days refrigerated. Examine weekly for bruises or shriveling.' },
        { kind: 'store', label: 'Freezing', text: 'When selecting chayote and summer squash for freezing, select young, tender squash. Dice to freeze.' },
        { kind: 'prep', label: '', text: 'Peel (optional) and bake whole, slice and stir-fry, boil, or slice thin for salad.\n\nWear kitchen gloves to prevent the sap from irritating your skin. Cut the chayote in half and remove the seed by slicing at a 45-degree angle either side of the seed.' },
        { kind: 'serve', label: '', text: 'Serve in broth or with escabeche, optionally sweetened.' },
      ],
    },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = GUIDES;
  else root.MP_GUIDES = GUIDES;
})(typeof self !== 'undefined' ? self : this);
