const fs = require("fs");
const domains = [
  "doubleclick.net",
  "googlesyndication.com",
  "googleadservices.com",
  "adnxs.com",
  "taboola.com",
  "outbrain.com",
];

const rules = domains.map((domain, i) => ({
  id: i + 1,
  priority: 1,
  action: { type: "block" },
  condition: {
    urlFilter: `||${domain}^`,
    resourceTypes: ["script", "image", "sub_frame", "xmlhttprequest"],
  },
}));

fs.writeFileSync("rules.json", JSON.stringify(rules, null, 2));
console.log(`Created ${rules.length} rules`)
