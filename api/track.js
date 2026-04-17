export default async function handler(req, res) {
  // 1. Extract the tracking data
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];
  const timestamp = new Date().toISOString();

  // 2. Log the data
  // For Vercel, this logs to your Runtime Logs dashboard.
  // In a production app, you would execute a database insert here (e.g., Supabase or MongoDB).
  console.log(`[${timestamp}] IP: ${ip} | Device: ${userAgent}`);

  // 3. Create a 1x1 transparent GIF buffer
  const pixel = Buffer.from(
    'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    'base64'
  );

  // 4. Set Headers (CRITICAL)
  // This prevents Notion's AWS CDN from caching the image. 
  // It forces Notion to request the image from your server every single time the page loads.
  res.setHeader('Content-Type', 'image/gif');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  // 5. Serve the pixel
  res.status(200).send(pixel);
}
