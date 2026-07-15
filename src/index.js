const _ = require("lodash");

const words = ["dependabot", "security", "update", "test"];
const title = _.startCase(words.join(" "));

console.log(`Template app running: ${title}`);
