# EmailJS Setup Guide for Origin Upvc Website

This guide will help you configure email functionality so you receive messages from your contact form and quote requests.

## Why EmailJS?

EmailJS allows you to send emails directly from your website without needing a backend server or database. It's perfect for static websites like yours!

## Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" (Free tier allows 200 emails/month)
3. Create your account

### Step 2: Add Email Service

1. After logging in, go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider:
   - Gmail (recommended for personal)
   - Outlook/Hotmail
   - Yahoo
   - Or use a custom SMTP server

4. **For Gmail:**
   - Click "Connect Account"
   - Sign in with your Google account
   - Allow EmailJS access
   - Give your service a name (e.g., "Origin Upvc Gmail")
   - Save the **Service ID** (you'll need this later)

### Step 3: Create Email Templates

You need TWO templates - one for contact form and one for quote requests.

#### Template 1: Contact Form

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Name it: "Origin Upvc Contact Form"
4. Set up the template:

**Subject Line:**
```
New Contact Message from {{name}}
```

**Email Body:**
```
You have received a new contact message from your Origin Upvc website.

Name: {{name}}
Email: {{email}}
Phone: {{phone}}
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from the Origin Upvc website contact form.
```

5. Click **Save** and note the **Template ID**

#### Template 2: Quote Request

1. Create another new template
2. Name it: "Origin Upvc Quote Request"
3. Set up the template:

**Subject Line:**
```
New Quote Request from {{name}}
```

**Email Body:**
```
You have received a new quote request from your Origin Upvc website.

=== CUSTOMER INFORMATION ===
Name: {{name}}
Email: {{email}}
Phone: {{phone}}
Address: {{address}}

=== PROJECT DETAILS ===
Services Requested: {{services}}
Quantity/Units: {{quantity}}
Width: {{width}} meters
Height: {{height}} meters
Total Area: {{area}} sq. meters
Preferred Color: {{color}}

=== PROJECT SPECIFICATIONS ===
Project Type: {{projectType}}
Timeline: {{timeline}}
Budget Range: {{budget}}

=== ADDITIONAL NOTES ===
{{additionalInfo}}

---
This quote request was sent from the Origin Upvc website quote form.
Reply to {{email}} to follow up with this customer.
```

4. Click **Save** and note the **Template ID**

### Step 4: Get Your Public Key

1. Click on your profile/account settings
2. Go to **General** tab
3. Find your **Public Key** (looks like: "xYz123AbCdEfG")
4. Copy this key

### Step 5: Update Your Website

Now you have:
- ✅ Service ID
- ✅ Contact Template ID
- ✅ Quote Template ID
- ✅ Public Key

Open the file `js/script.js` and find these sections:

**1. At the top of the file (around line 6):**

Replace:
```javascript
// emailjs.init('YOUR_PUBLIC_KEY');
```

With:
```javascript
emailjs.init('YOUR_PUBLIC_KEY_HERE');
```

**2. Quote Form Section (around line 141):**

Find this commented code:
```javascript
/* PRODUCTION CODE - Uncomment this and configure EmailJS
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
```

Replace with your actual IDs and UNCOMMENT (remove /* and */):
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_QUOTE_TEMPLATE_ID', formData)
    .then(function(response) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Quote request submitted successfully! We will contact you soon.';
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
        quoteForm.reset();
        estimateSummary.innerHTML = '<p>Fill in the form above to see your project summary</p>';
    }, function(error) {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Failed to send request. Please try again or contact us directly.';
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
        console.error('EmailJS Error:', error);
    });
```

**3. Contact Form Section (around line 189):**

Find this commented code:
```javascript
/* PRODUCTION CODE - Uncomment this and configure EmailJS
emailjs.send('YOUR_SERVICE_ID', 'YOUR_CONTACT_TEMPLATE_ID', formData)
```

Replace with your actual IDs and UNCOMMENT:
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_CONTACT_TEMPLATE_ID', formData)
    .then(function(response) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Message sent successfully! We will get back to you soon.';
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        contactForm.reset();
    }, function(error) {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✗ Failed to send message. Please try again or contact us directly.';
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        console.error('EmailJS Error:', error);
    });
```

**4. Remove DEMO MODE code**

After uncommenting the EmailJS code, you can remove the demo setTimeout sections that simulate the form submission.

### Step 6: Test Your Forms

1. Open your website in a browser
2. Go to the Contact page
3. Fill out the form with your email
4. Submit and check your inbox
5. Repeat for the Quote page

## Troubleshooting

### Not Receiving Emails?

1. **Check spam folder** - EmailJS emails might go to spam initially
2. **Verify Service ID and Template IDs** - Make sure they match exactly
3. **Check Public Key** - Ensure it's correctly entered
4. **Look at browser console** - Press F12 and check for error messages
5. **Check EmailJS dashboard** - See if requests are being received

### Common Errors

**"Public key is invalid"**
- You forgot to initialize EmailJS or used the wrong key

**"Template not found"**
- Template ID is incorrect or template wasn't saved

**"Service not found"**
- Service ID is incorrect or service wasn't properly configured

## Email Limits

Free tier includes:
- 200 emails per month
- If you need more, upgrade to paid plan ($7/month for 1000 emails)

## Security Note

The Public Key is safe to expose in client-side code. However, keep your:
- Private Key secret (don't put in code)
- Email service credentials secure
- EmailJS dashboard password strong

## Alternative: Contact Form Services

If you prefer not to use EmailJS, you can also use:
- **Formspree** (https://formspree.io/)
- **Getform** (https://getform.io/)
- **Form-Data** (https://form-data.com/)

These work similarly and are also free for basic usage.

## Need Help?

EmailJS Documentation: https://www.emailjs.com/docs/

---

Once configured, your website will automatically send you emails whenever someone:
- Submits a contact form inquiry
- Requests a quote with their project details
