const fs = require('fs');
const path = require('path');

const curDir = __dirname;

const headerHtml = `    <nav class="navbar">
        <div class="nav-container">
            <a href="/index.html" class="logo">Auxein</a>
            <ul class="nav-links">
                <li><a href="/index.html">Home</a></li>
                <li class="dropdown-container">
                    <a href="/product.html?cat=av-wiselock#all">Products <span class="arrow">↓</span></a>
                    <ul class="dropdown-v2">
                        <li class="nested">
                            <a href="/product.html?cat=av-wiselock">Trauma <span style="font-size: 1rem; color: #333; margin-left: 5px; font-weight: bold;">&rsaquo;</span></a>
                            <ul class="sub-dropdown">
                                <li><a href="/product.html?cat=av-wiselock">AV Wiselock</a></li>
                                <li><a href="/product.html?cat=wise-lock-locking-plates">Wiselock Locking Plates</a></li>
                                <li><a href="/product.html?cat=wise-lock-hand-foot-system">Wiselock Hand & Foot Systems</a></li>
                                <li><a href="/product.html?cat=cannulated-screws">Cannulated Screws</a></li>
                                <li><a href="/product.html?cat=pelvic-plating-system">Pelvic Plating</a></li>
                                <li><a href="/product.html?cat=traumatology">Traumatology</a></li>
                                <li><a href="/product.html?cat=pediatric-system">Pediatric System</a></li>
                            </ul>
                        </li>
                        <li><a href="/product.html?cat=nailing-system">Nailing System</a></li>
                        <li><a href="/product.html?cat=spine">Spine</a></li>
                        <li><a href="/product.html?cat=hip-prosthesis">Arthroplasty</a></li>
                        <li><a href="/product.html?cat=cmf-cranio-maxillo-facial-system">CMF - PSI</a></li>
                        <li><a href="/product.html?cat=sports-medicine">Sports Medicine</a></li>
                        <li><a href="/product.html?cat=power-tools">Power Tools</a></li>
                    </ul>
                </li>
                <li><a href="https://www.dais.academy/">Medical Education</a></li>
                <li><a href="/publication.html">Publication</a></li>
                <li><a href="/index.html#contact">Contact</a></li>
                <li class="search-nav-item">
                    <a href="/index.html#search-section" class="nav-search-link" title="Search Products">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </a>
                </li>
            </ul>
            <div class="mobile-toggle" id="mobileToggle">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    </nav>`;

const files = fs.readdirSync(curDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(curDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace navbar
    const navRegex = /<nav class="navbar"[\s\S]*?>[\s\S]*?<\/nav>/;
    if (navRegex.test(content)) {
        let finalHeader = headerHtml;
        
        // Check if it's a product page
        const productKeywords = ['product', '-system', 'wise-lock', 'nailing', 'prosthesis', 'system', 'hand', 'foot', 'screw', 'cage', 'drill', 'saw'];
        const isProductPage = productKeywords.some(k => file.includes(k)) && file !== 'index.html';
        
        if (isProductPage) {
            finalHeader = finalHeader.replace('<li class="search-nav-item">', '<li class="search-nav-item" style="display:none;">');
        }

        content = content.replace(navRegex, finalHeader);

        // Inject sticky buttons after <body> if missing
        const stickyHtml = `    <div class="sticky-sidebar">
        <a href="https://wa.me/1234567890" class="sticky-btn whatsapp" title="WhatsApp Us" target="_blank">
            <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
        </a>
        <a href="#contact" class="sticky-btn email" title="Email Us">
            <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
        </a>
    </div>`;

        if (!content.includes('sticky-sidebar')) {
            content = content.replace('<body', stickyHtml + '\n<body').replace('<body', '<body'); // ensure after opening body
            // More reliable: inject after <body...>
            content = content.replace(/(<body[^>]*>)/, `$1\n${stickyHtml}`);
        }
        
        // Ensure script.js is at the bottom if missing
        if (!content.includes('JS/script.js')) {
            content = content.replace('</body>', '    <script src="/JS/script.js"></script>\n</body>');
        }
        
        console.log(`Updating ${file}...`);
        fs.writeFileSync(filePath, content);
    }
});

console.log('Sync complete.');
