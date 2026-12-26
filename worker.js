// Gives shared Bamtol World links their own picture, title and price.
const SUPABASE_URL = "https://yrscujspoufslwabqnbp.supabase.co";

export default {
  async fetch(request, env) {
    const page = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    if (!(page.headers.get("content-type") || "").includes("text/html")) return page;

    let title = "Bamtol World | Your Style Haven";
    let desc = "Clothing, footwear, accessories and jewelry. Order on WhatsApp.";
    let image = new URL("/gii.png", url).href;

    const id = url.searchParams.get("product");
    if (id && env.SUPABASE_KEY) {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}&select=name,description,price,image_url`,
          { headers: { apikey: env.SUPABASE_KEY, Authorization: `Bearer ${env.SUPABASE_KEY}` } }
        );
        const [p] = res.ok ? await res.json() : [];
        if (p) {
          title = `${p.name} - ₦${Number(p.price).toLocaleString("en-NG")}`;
          desc = p.description || desc;
          if (p.image_url) image = new URL(p.image_url, url).href;
        }
      } catch (e) {
        console.log("Preview lookup failed", e.message);
      }
    }

    const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const tags = `
      <meta property="og:site_name" content="Bamtol World">
      <meta property="og:type" content="website">
      <meta property="og:title" content="${esc(title)}">
      <meta property="og:description" content="${esc(desc)}">
      <meta property="og:url" content="${esc(url.href)}">
      <meta property="og:image" content="${esc(image)}">
      <meta name="twitter:card" content="summary_large_image">`;

    return new HTMLRewriter()
      .on("head", { element(head) { head.append(tags, { html: true }); } })
      .transform(page);
  }
};
