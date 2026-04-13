const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8').split('\n');

const getRange = (start, end) => content.slice(start - 1, end).filter(l => l !== undefined);

const blocks = {
    top: getRange(1, 145),
    hero: getRange(146, 167),
    values: getRange(169, 221),
    products: getRange(224, 308),
    drill: getRange(311, 371),
    trust: getRange(374, 395),
    innovation: getRange(398, 426),
    global: getRange(431, 462),
    stats: getRange(465, 492),
    education: getRange(495, 563),
    events: getRange(567, 638),
    about: getRange(641, 671),
    contact: getRange(674, 753),
    search: getRange(758, 801),
    bottom: getRange(803, 1000) // 1000 to be safe
};

// Target Order:
// 1. Carousel Banner (hero)
// 2. RTBS (values)
// 3. Our Products (products + drill)
// 4. What's New (events) + Clinical Research (innovation) + Certifications (trust)
// 5. Medical Education/DAIS (education)
// 6. News & Blogs (global + stats + about)
// 7. How Can We Help You (contact)
// 8. Find Specific Product (search)

const newOrder = [
    ...blocks.top,
    ...blocks.hero,
    '\n',
    ...blocks.values,
    '\n',
    ...blocks.products,
    '\n',
    ...blocks.drill,
    '\n',
    ...blocks.events, // What's New
    '\n',
    ...blocks.innovation, // Clinical Research
    '\n',
    ...blocks.trust, // Certifications
    '\n',
    ...blocks.education, // Medical Education
    '\n',
    ...blocks.global, // News & Blogs (Global Context)
    ...blocks.stats,  // News & Blogs (Data)
    ...blocks.about,  // News & Blogs (Company News)
    '\n',
    ...blocks.contact, // How Can We Help
    '\n',
    ...blocks.search,  // Find Specific Product
    '\n',
    ...blocks.bottom
];

fs.writeFileSync('index.html', newOrder.join('\n'));
console.log('Home page reordered successfully.');
