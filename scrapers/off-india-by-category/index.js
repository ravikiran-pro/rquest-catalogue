'use strict';

/**
 * Open Food Facts — India, one query per specific category tag. Each query is capped at 1,000
 * results for anonymous clients, so splitting by category reaches far more of the India set
 * than the single 1,000-result sample `off-india` loads. Same licence (ODbL), same API policy
 * (≤ 10 search requests a minute, identified User-Agent) and same transform as off-india.
 *
 * Tags are the specific ones from seeds/off_category_map.csv (broad tags such as en:snacks
 * are left out: they overlap the specific ones and would only repeat records).
 */
const { makeOpenFactsCollector } = require('../_shared/openfacts');

const CATEGORIES = [
  'en:ghee', 'en:butters', 'en:ice-creams', 'en:milk-substitutes',
  'en:chips-and-fries', 'en:potato-crisps', 'en:biscuits-and-crackers', 'en:cookies', 'en:cakes', 'en:breads', 'en:rusks',
  'en:candies', 'en:chocolates', 'en:cocoa-and-its-products',
  'en:sodas', 'en:waters', 'en:fruit-juices', 'en:juices-and-nectars', 'en:energy-drinks',
  'en:teas', 'en:instant-coffees', 'en:instant-noodles', 'en:pastas', 'en:vermicelli',
  'en:spices', 'en:spice-blends', 'en:sauces', 'en:ketchup', 'en:jams', 'en:honeys', 'en:pickles', 'en:chutneys',
  'en:lentils', 'en:peanuts', 'en:dried-fruits', 'en:seeds', 'en:vegetable-oils',
  'en:flours', 'en:wheat-flours', 'en:rices', 'en:breakfast-cereals', 'en:sugars', 'en:salts',
  'en:baby-foods', 'en:ready-meals', 'en:frozen-foods',
  'en:eggs', 'en:fishes', 'en:fruits', 'en:vegetables', 'en:dietary-supplements',
];

module.exports = makeOpenFactsCollector({
  name: 'off-india-by-category',
  host: 'world.openfoodfacts.org',
  siteName: 'Open Food Facts',
  title: 'Open Food Facts — India, by category',
  categories: CATEGORIES,
  feeds: ['kirana', 'supermarket', 'dairy', 'bakery', 'sweet_shop', 'dry_fruits_spices', 'organic_store', 'health_wellness', 'ice_cream_juice', 'cafe', 'food_groceries'],
  maxPages: 10,
});
