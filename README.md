# Public Assets

This folder contains static assets that are served directly by the web server.

## Files

### Icons & Favicons
- `favicon.svg` - Main favicon (SVG format, scalable)
- `favicon.ico` - Fallback favicon for older browsers (create from favicon.svg)
- `apple-touch-icon.png` - iOS home screen icon (180x180px)
- `icon-192.png` - PWA icon (192x192px)
- `icon-512.png` - PWA icon (512x512px)

### PWA Files
- `manifest.json` - Progressive Web App manifest
- `sw.js` - Service Worker (optional, for offline support)

### SEO & Configuration
- `robots.txt` - Search engine crawler instructions
- `.htaccess` - Apache server configuration
- `sitemap.xml` - Site structure for search engines (optional)

### Social Media Images
- `og-image.png` - Open Graph image for social sharing (1200x630px)
- `twitter-image.png` - Twitter card image (1200x600px)

### Screenshots (for PWA)
- `screenshot-1.png` - Dashboard view (1280x720px)
- `screenshot-2.png` - Document upload view (1280x720px)

## Creating Missing Assets

### Generate PNG Icons from SVG

You can use online tools or command-line tools to convert the SVG favicon to PNG:

**Using ImageMagick:**
```bash
# Install ImageMagick first
convert favicon.svg -resize 192x192 icon-192.png
convert favicon.svg -resize 512x512 icon-512.png
convert favicon.svg -resize 180x180 apple-touch-icon.png
convert favicon.svg -resize 32x32 favicon.ico
```

**Using Online Tools:**
- https://realfavicongenerator.net/
- https://favicon.io/favicon-converter/

### Create Social Media Images

Use design tools like:
- Canva (https://www.canva.com/)
- Figma (https://www.figma.com/)
- Adobe Express (https://www.adobe.com/express/)

**Recommended Sizes:**
- Open Graph: 1200x630px
- Twitter Card: 1200x600px
- Include app logo, tagline, and gradient background

### Create Screenshots

1. Run the application
2. Navigate to each tab
3. Take screenshots at 1280x720 resolution
4. Save as PNG files

## Notes

- All icons should use the app's gradient colors (#667eea to #764ba2)
- Maintain consistent branding across all assets
- Optimize images for web (use tools like TinyPNG or ImageOptim)
- Test PWA functionality on mobile devices
