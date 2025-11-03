# E-Commerce Image CDN

A lightweight, free image hosting solution using GitHub and jsDelivr CDN for e-commerce product images.

## 📁 Folder Structure

```
public/
├── BOOKS/          # Book product images
├── Botels/         # Bottle product images  
├── COSTERS/        # Coaster product images
└── CUPS/           # Cup product images
```

## 🚀 How to Use jsDelivr URLs

### Basic URL Format
```
https://cdn.jsdelivr.net/gh/<username>/ecom-image-cdn@main/public/<folder>/<filename>
```

### Example URLs
```
https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/BOOKS/AKV_2020-Edit.jpg
https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/CUPS/AKV_2002-Edit.jpg
https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/COSTERS/AKV_2027.jpg
https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/Botels/AKV_1985-Edit.jpg
```

### Using in HTML
```html
<img src="https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/BOOKS/AKV_2020-Edit.jpg" alt="Book Product" />
```

### Using in CSS
```css
.product-image {
    background-image: url('https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/CUPS/AKV_2002-Edit.jpg');
}
```

## 🔄 Cache Management

### Purge Cache (When Image Updated)
jsDelivr automatically caches files for 7 days. To force cache refresh:

1. **Version-based purging** (Recommended):
   ```
   https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@v1.0.1/public/BOOKS/AKV_2020-Edit.jpg
   ```

2. **Manual purge** (Use sparingly):
   ```
   https://purge.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/BOOKS/AKV_2020-Edit.jpg
   ```

3. **Latest commit hash**:
   ```
   https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@<commit-hash>/public/BOOKS/AKV_2020-Edit.jpg
   ```

## 📋 Best Practices

### Image Optimization
- ✅ **File Size**: Keep images under 1MB for faster loading
- ✅ **Format**: Use JPEG for photos, PNG for graphics with transparency
- ✅ **Compression**: Optimize images before uploading (80-85% quality)
- ✅ **Dimensions**: Use appropriate dimensions for your use case

### Naming Conventions
- ✅ **Use descriptive names**: `product-name-variant.jpg`
- ✅ **No spaces**: Use hyphens or underscores
- ✅ **Lowercase**: Consistent naming (optional but recommended)
- ✅ **Version control**: Add version numbers if needed

### Repository Management
- ✅ **Organize by category**: Keep images in appropriate folders
- ✅ **Regular cleanup**: Remove unused images
- ✅ **Use releases**: Tag versions for better cache control
- ✅ **Monitor size**: GitHub has 1GB repository limit

## 🛠️ Automated Tools

### Generate CDN Links
Run the included Node.js script to generate a JSON file with all image URLs:

```bash
npm install
npm run generate-links
```

This creates `cdn-links.json` with all your image URLs:
```json
[
  {
    "file": "BOOKS/AKV_2020-Edit.jpg",
    "url": "https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/BOOKS/AKV_2020-Edit.jpg"
  },
  {
    "file": "CUPS/AKV_2002-Edit.jpg", 
    "url": "https://cdn.jsdelivr.net/gh/yourusername/ecom-image-cdn@main/public/CUPS/AKV_2002-Edit.jpg"
  }
]
```

## 🔧 Setup Instructions

1. **Fork/Clone this repository**
2. **Replace `yourusername` with your GitHub username** in examples
3. **Add your images** to the appropriate folders
4. **Commit and push** to GitHub
5. **Use the jsDelivr URLs** in your e-commerce dashboard

## 📊 Usage Statistics

Monitor your CDN usage at: `https://www.jsdelivr.com/package/gh/yourusername/ecom-image-cdn`

## ⚠️ Limitations

- **File size**: 50MB per file limit
- **Repository size**: 1GB total limit
- **Bandwidth**: Unlimited (jsDelivr)
- **Availability**: 99.9% uptime SLA

## 🤝 Contributing

1. Add images to appropriate folders
2. Follow naming conventions
3. Optimize images before uploading
4. Update this README if needed

## 📄 License

This repository is public and free to use for hosting e-commerce images.