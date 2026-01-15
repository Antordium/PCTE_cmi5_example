# Images Folder

This folder should contain all images used in the training course.

## Required Images

Add the following images to this folder. The filenames must match exactly for the course to display them correctly:

| Filename | Description | Recommended Size |
|----------|-------------|------------------|
| `cyber_overview.png` | Cybersecurity landscape overview diagram | 1200x675 (16:9) |
| `phishing_email.png` | Example phishing email with red flags highlighted | 1200x800 |
| `password_strength.png` | Password strength comparison infographic | 1200x675 |
| `social_engineering.png` | Social engineering tactics diagram | 1200x675 |
| `malware_types.png` | Types of malware infographic | 1200x675 |
| `safe_browsing.png` | Browser security indicators (HTTPS, padlock) | 1200x675 |
| `data_protection.png` | Data lifecycle and protection practices | 1200x675 |
| `incident_response.png` | Incident response workflow diagram | 1200x675 |

## Image Guidelines

### Format
- **Preferred format:** PNG (for screenshots and diagrams) or JPG (for photos)
- **Maximum file size:** Keep under 500KB per image for faster loading

### Dimensions
- **Aspect ratio:** 16:9 recommended for consistency
- **Minimum width:** 1200px for high-resolution displays
- **Maximum width:** 1920px (larger files slow down loading)

### Content Guidelines
1. **Clarity:** Ensure text in images is readable at 100% zoom
2. **Contrast:** Use high contrast colors for accessibility
3. **Annotations:** Highlight key points with arrows, circles, or callout boxes
4. **Branding:** Keep consistent color scheme with the course theme (cyan, purple, dark backgrounds)

### Creating Your Own Images

For a professional look, consider:
- **Screenshots:** Use browser dev tools to capture clean screenshots
- **Diagrams:** Tools like draw.io, Lucidchart, or Canva
- **Infographics:** Canva, Piktochart, or Adobe Express

### Placeholder Images

If you don't have images ready, the course will still function but image boxes will show broken image icons. You can use placeholder services during development:

```html
<!-- Example placeholder (not for production) -->
<img src="https://via.placeholder.com/1200x675/0A0F1A/00D4FF?text=Cyber+Overview" alt="Placeholder">
```

## Background Image (Optional)

You can also add a custom background image:
- **Filename:** `cyber_background.jpg`
- **Size:** 1920x1080 minimum
- **Style:** Dark, subtle cyber/tech themed image
- **Opacity:** Will be displayed at ~15% opacity

To enable, update `styles.css`:
```css
.background-layer {
    background: url('images/cyber_background.jpg') center/cover no-repeat;
}
```
