# Origin Upvc Website

A modern, responsive website for Origin Upvc - showcasing UPVC Windows, Doors, Rolling Shutters, and Shower Cabins.

## Features

✅ **Responsive Design** - Works perfectly on all devices (desktop, tablet, mobile)
✅ **Modern UI/UX** - Clean, professional design with smooth animations
✅ **Service Pages** - Detailed information about all services
✅ **Quote Calculator** - Interactive form where customers can enter requirements and calculations
✅ **Contact Form** - Easy way for customers to reach you
✅ **Social Media Integration** - Links to Facebook, Instagram, and TikTok
✅ **Email Integration** - Forms send emails directly to you (via EmailJS)
✅ **No Database Required** - Pure frontend solution
✅ **Gallery Section** - Showcase your latest work

## Pages

1. **Home (index.html)** - Landing page with services overview and gallery
2. **Services (services.html)** - Detailed information about each service
3. **Get Quote (quote.html)** - Interactive calculator for customers to submit requirements
4. **Contact (contact.html)** - Contact form with business information and social media links

## Setup Instructions

### 1. Basic Setup

Simply open `index.html` in your web browser to view the website locally.

### 2. Configure Social Media Links

Edit the social media links in all HTML files:

```html
<!-- Replace # with your actual social media URLs -->
<a href="https://facebook.com/yourpage" target="_blank" title="Facebook">
<a href="https://instagram.com/yourpage" target="_blank" title="Instagram">
<a href="https://tiktok.com/@yourpage" target="_blank" title="TikTok">
```

### 3. Add Your Images

Replace placeholder images in the `images/` folder with your actual photos:

**Required Images:**
- `window1.jpg`, `window2.jpg` - UPVC Windows
- `door1.jpg`, `door2.jpg` - UPVC Doors
- `shutter1.jpg` - Rolling Shutters
- `shower1.jpg` - Shower Cabins
- `window-detail.jpg` - Windows detail page
- `door-detail.jpg` - Doors detail page
- `shutter-detail.jpg` - Rolling Shutters detail page
- `shower-detail.jpg` - Shower Cabins detail page

**Recommended Image Sizes:**
- Gallery images: 800x600px (landscape)
- Detail images: 1200x800px (landscape)

### 4. Configure Email Functionality (EmailJS)

To receive emails from the contact and quote forms:

1. **Sign up for EmailJS** (Free tier available)
   - Visit: https://www.emailjs.com/
   - Create a free account

2. **Create Email Service**
   - Go to Email Services
   - Add your email service (Gmail, Outlook, etc.)
   - Note your SERVICE_ID

3. **Create Email Templates**
   
   **Contact Form Template:**
   - Create a new template for contact messages
   - Use these variables in your template:
     - {{name}} - Customer name
     - {{email}} - Customer email
     - {{phone}} - Phone number
     - {{subject}} - Message subject
     - {{message}} - Message content
   - Note your CONTACT_TEMPLATE_ID

   **Quote Form Template:**
   - Create another template for quote requests
   - Use these variables:
     - {{name}}, {{email}}, {{phone}}, {{address}}
     - {{services}} - Selected services
     - {{quantity}}, {{width}}, {{height}}, {{area}}
     - {{color}}, {{projectType}}, {{timeline}}, {{budget}}
     - {{additionalInfo}}
   - Note your QUOTE_TEMPLATE_ID

4. **Get Your Public Key**
   - Go to Account > General
   - Copy your Public Key

5. **Update JavaScript File**
   
   Open `js/script.js` and update the configuration:

   ```javascript
   // Replace these with your actual values
   emailjs.init('YOUR_PUBLIC_KEY');
   
   // In the quote form section (around line 141)
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_QUOTE_TEMPLATE_ID', formData)
   
   // In the contact form section (around line 165)
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_CONTACT_TEMPLATE_ID', formData)
   ```

### 5. Update Business Information

Edit `contact.html` to add your actual business details:

```html
<p>+1 (555) 123-4567</p>  <!-- Your phone number -->
<p>info@originupvc.com</p>  <!-- Your email -->
<p>123 Business Street<br>Your City, State 12345</p>  <!-- Your address -->
```

## Deployment Options

### Option 1: GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in repository settings
4. Your site will be live at: `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)
1. Sign up at https://www.netlify.com/
2. Drag and drop your folder
3. Get instant deployment with HTTPS

### Option 3: Traditional Web Hosting
1. Upload all files to your hosting via FTP
2. Access via your domain name

## File Structure

```
Origins/
├── index.html          # Home page
├── services.html       # Services page
├── contact.html        # Contact page
├── quote.html          # Quote calculator page
├── css/
│   └── style.css      # All styles
├── js/
│   └── script.js      # All JavaScript functionality
└── images/            # Your photos go here
    ├── window1.jpg
    ├── window2.jpg
    ├── door1.jpg
    ├── door2.jpg
    ├── shutter1.jpg
    ├── shower1.jpg
    ├── window-detail.jpg
    ├── door-detail.jpg
    ├── shutter-detail.jpg
    └── shower-detail.jpg
```

## Customization

### Change Colors

Edit `css/style.css` to change the color scheme (lines 9-19):

```css
:root {
    --primary-color: #2563eb;    /* Main blue color */
    --secondary-color: #1e40af;  /* Darker blue */
    --accent-color: #f59e0b;     /* Orange/yellow accent */
    /* ... */
}
```

### Modify Content

- Edit HTML files directly to change text content
- All content is clearly structured with comments

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome)

## Need Help?

The website is currently running in **DEMO MODE** where form submissions are simulated. Once you configure EmailJS following the instructions above, the forms will send real emails to your inbox.

## License

This website is created for Origin Upvc. Feel free to modify and use as needed.

---

**Note:** Remember to replace placeholder images and configure EmailJS before going live!
