export default {
  async fetch(request, env) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ScrapeForAI — LLM-Ready Web Data in One API Call</title>
    <meta name="description" content="Convert any URL into clean, structured Markdown optimized for RAG and Agentic workflows.">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%); color: #fff; min-height: 100vh; }
        .container { max-width: 1000px; margin: 0 auto; padding: 60px 20px; text-align: center; }
        .badge { background: linear-gradient(90deg, #00d9ff, #00ff88); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 14px; font-weight: 600; letter-spacing: 2px; margin-bottom: 20px; display: inline-block; }
        h1 { font-size: clamp(2.5rem, 6vw, 4rem); line-height: 1.1; margin-bottom: 24px; font-weight: 800; }
        h1 .highlight { background: linear-gradient(90deg, #ff6b6b, #feca57); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .subheadline { font-size: 1.3rem; color: #a0a0b0; margin-bottom: 40px; max-width: 700px; margin-left: auto; margin-right: auto; line-height: 1.6; }
        .cta-btn { display: inline-block; background: linear-gradient(90deg, #00d9ff, #00ff88); color: #000; padding: 18px 40px; font-size: 1.1rem; font-weight: 700; border-radius: 8px; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 20px rgba(0, 217, 255, 0.3); }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 30px rgba(0, 217, 255, 0.5); }
        .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin: 60px 0; text-align: left; }
        .feature { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 30px; }
        .feature h3 { font-size: 1.2rem; margin-bottom: 12px; color: #00d9ff; }
        .feature p { color: #a0a0b0; line-height: 1.6; }
        .pricing { margin: 80px 0; }
        .pricing h2 { font-size: 2rem; margin-bottom: 40px; }
        .price-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
        .price-card { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 30px; }
        .price-card:hover { border-color: #00d9ff; }
        .price-card.popular { border: 2px solid #00ff88; position: relative; }
        .price-card.popular::before { content: "POPULAR"; position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #00ff88; color: #000; padding: 4px 12px; border-radius: 4px; font-size: 11px; font-weight: 700; }
        .price-card h4 { font-size: 1.1rem; margin-bottom: 8px; }
        .price-card .price { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
        .price-card .price span { font-size: 1rem; font-weight: 400; color: #a0a0b0; }
        .price-card ul { list-style: none; margin: 20px 0; text-align: left; }
        .price-card li { color: #a0a0b0; padding: 6px 0; font-size: 0.9rem; }
        .price-card li::before { content: "✓ "; color: #00ff88; }
        .code-box { background: #1a1a2e; border-radius: 12px; padding: 24px; margin: 40px auto; max-width: 600px; text-align: left; font-family: monospace; font-size: 0.9rem; color: #00ff88; overflow-x: auto; }
        footer { margin-top: 80px; color: #666; font-size: 0.9rem; }
        footer a { color: #00d9ff; text-decoration: none; }
    </style>
</head>
<body>
    <div class="container">
        <div class="badge">🚀 BETA — FIRST 100 CREDITS FREE</div>
        <h1>Stop Feeding Your LLM <span class="highlight">Garbage Data.</span></h1>
        <p class="subheadline">Convert any URL into clean, structured Markdown optimized for RAG and Agentic workflows. One API call. Zero headless browser headaches.</p>
        <a href="mailto:sales@bodywave.org?subject=ScrapeForAI%20Early%20Access" class="cta-btn">Get Early Access → First 100 Credits Free</a>
        
        <div class="code-box">
            # One curl. Clean Markdown. Ready for your LLM.<br><br>
            curl https://api.scrapeforai.com/v1/scrape \\<br>
            &nbsp;&nbsp;-H "Authorization: Bearer YOUR_API_KEY" \\<br>
            &nbsp;&nbsp;-d '{"url": "https://example.com"}'
        </div>

        <div class="features">
            <div class="feature">
                <h3>📄 LLM-Ready Markdown</h3>
                <p>We strip the noise (navs, footers, ads) so your context window stays focused on what matters.</p>
            </div>
            <div class="feature">
                <h3>🛡️ Bypass Barriers</h3>
                <p>Built-in proxy rotation and CAPTCHA solving. If a human can see it, your AI can read it.</p>
            </div>
            <div class="feature">
                <h3>⚡ MCP Ready</h3>
                <p>Connect directly to Cursor, Claude, or any MCP-enabled tool in seconds.</p>
            </div>
        </div>

        <div class="pricing">
            <h2>Simple Pricing</h2>
            <div class="price-grid">
                <div class="price-card">
                    <h4>Developer</h4>
                    <div class="price">$29<span>/mo</span></div>
                    <ul><li>5,000 scrapes/month</li><li>Clean Markdown</li><li>Basic proxies</li></ul>
                </div>
                <div class="price-card popular">
                    <h4>Growth</h4>
                    <div class="price">$79<span>/mo</span></div>
                    <ul><li>20,000 scrapes/month</li><li>Priority proxies</li><li>JS rendering</li></ul>
                </div>
                <div class="price-card">
                    <h4>Agentic</h4>
                    <div class="price">$199<span>/mo</span></div>
                    <ul><li>60,000 scrapes/month</li><li>Premium proxies</li><li>CAPTCHA solving</li></ul>
                </div>
                <div class="price-card">
                    <h4>Pay-As-You-Go</h4>
                    <div class="price">$0.01<span>/scrape</span></div>
                    <ul><li>No commitment</li><li>All features</li><li>$5 minimum</li></ul>
                </div>
            </div>
        </div>
        <footer><p>Built by <a href="https://bodywave.org">BODYWAVE LLC</a> • Wyoming, USA</p></footer>
    </div>
</body>
</html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html' } });
  }
};
