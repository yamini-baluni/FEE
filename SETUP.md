# Medora Hospital Management System - Setup & Usage Guide

## 🚀 Quick Start

Your hospital management website is now fully connected and ready to use!

### Option 1: Open Directly in Browser (Easiest)
1. Navigate to: `d:\fee2\web\static\`
2. Double-click `index.html` to open in your default browser
3. Or open `dashboard.html` for the main dashboard

### Option 2: Use a Local Web Server (Recommended)

**Using Python (if installed):**
```bash
cd d:\fee2\web\static
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Using Node.js:**
```bash
npm install -g http-server
cd d:\fee2\web\static
http-server
```
Then open: `http://localhost:8080`

## 📄 Available Pages

| Page | URL | Purpose |
|------|-----|---------|
| Home | `index.html` | Landing page with all options |
| Dashboard | `dashboard.html` | Main dashboard with role selection |
| Admin Dashboard | `admin-dashboard.html` | Admin controls and user management |
| Patient Dashboard | `patient-dashboard.html` | Patient-specific portal |
| Doctor Dashboard | `doctor-dashboard.html` | Doctor-specific portal |
| Appointments | `appointments.html` | Appointment management |
| Medical Records | `medical-records.html` | Patient records management |
| Prescriptions | `prescriptions.html` | Prescription management |
| Billing | `billing.html` | Billing & payment system |
| Reports | `reports.html` | System reports & analytics |
| Add Patient | `add-patient.html` | New patient registration |
| System Settings | `system-settings.html` | System configuration |
| Backup | `backup.html` | Backup & restore operations |

## 🔗 Navigation Features

### Available Navigation Functions
All pages can use these JavaScript functions:

```javascript
// Main navigation
goToDashboard()              // Main dashboard
goToAdminDashboard()         // Admin console
goToPatientDashboard()       // Patient portal
goToDoctorDashboard()        // Doctor portal

// Feature navigation
goToAppointments()           // Appointments
goToMedicalRecords()         // Medical records
goToPrescriptions()          // Prescriptions
goToBilling()                // Billing
goToReports()                // Reports
goToSystemSettings()         // Settings
goToAddPatient()             // Add patient
goToBackup()                 // Backup
```

### Navigation Usage
Click anywhere in your HTML to navigate:
```html
<!-- Using onclick -->
<a onclick="goToAppointments()">Go to Appointments</a>
<button onclick="goToDashboard()">Back to Dashboard</button>

<!-- Using href (direct link) -->
<a href="appointments.html">Appointments</a>
```

## 📊 System Structure

```
d:\fee2\
├── web\
│   └── static\
│       ├── index.html                    ✓ Start here!
│       ├── dashboard.html
│       ├── admin-dashboard.html
│       ├── patient-dashboard.html
│       ├── doctor-dashboard.html
│       ├── appointments.html
│       ├── medical-records.html
│       ├── prescriptions.html
│       ├── billing.html
│       ├── reports.html
│       ├── system-settings.html
│       ├── add-patient.html
│       ├── backup.html
│       ├── navigation.js                 ✓ Navigation system
│       ├── README.md                     ✓ Full documentation
│       └── SETUP.md                      ✓ This file
```

## ✨ Key Features

### 1. **Fully Connected Pages**
- All pages are linked together
- Click the Medora logo to return to dashboard
- Use navigation buttons to move between sections
- Quick action buttons for fast access

### 2. **Role-Based Dashboards**
- **Admin**: System management, user controls, reports
- **Patient**: Appointments, medical records, billing
- **Doctor**: Patient management, prescriptions, records

### 3. **Appointment Management**
- Book appointments
- Manage appointment status
- Filter by date, doctor, or status
- View appointment details

### 4. **Medical Records**
- Upload and download documents
- Organize by type (lab, imaging, prescriptions)
- Search and filter records
- Track record status

### 5. **Prescription Tracking**
- View active prescriptions
- Track medication dosages
- Doctor information
- Prescription history

### 6. **Billing System**
- View invoices
- Track payment status
- Download bills
- Payment history

### 7. **Admin Console**
- Manage users
- View system status
- Generate reports
- System configuration

## 🎯 Common Tasks

### Access the Home Page
```
Open: index.html
```

### Go to Patient Dashboard
```
Click: Patient Portal button on home page
Or directly open: patient-dashboard.html
```

### Navigate to Appointments
```
From any page:
1. Click "Appointments" button (if available)
2. Or use: onclick="goToAppointments()"
3. Or click direct link: <a href="appointments.html">
```

### Return to Main Dashboard
```
Click the Medora logo in the top-left corner
Or click "Dashboard" button in navigation
```

### Access Admin Console
```
Click: Admin Console button on home page
Or directly open: admin-dashboard.html
```

## 🔧 Technical Details

### Navigation System (`navigation.js`)
- Centralized route management
- Easy-to-use navigation functions
- Consistent across all pages
- No backend required

### Styling
- Uses Tailwind CSS framework
- Responsive design (mobile-friendly)
- Modern UI components
- Professional color scheme

### Browser Requirements
- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- No plugins required
- Mobile-friendly

## 🎨 Customization

### Add New Page
1. Create `new-page.html`
2. Include: `<script src="navigation.js"></script>`
3. Add to routes in `navigation.js`:
```javascript
static routes = {
    newPage: 'new-page.html'
};
```
4. Add function:
```javascript
static goToNewPage() {
    this.go('newPage');
}
```

### Change Colors
Edit the color values in HTML `<style>` section:
```html
<script>
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    'custom-blue': '#YOUR_COLOR_CODE'
                }
            }
        }
    }
</script>
```

### Modify Navigation
Edit `navigation.js` to add/remove routes or functions.

## 📱 Mobile Compatibility
- All pages are responsive
- Works on tablets and phones
- Mobile-friendly navigation
- Touch-optimized buttons

## ❓ Troubleshooting

### Problem: Links not working
**Solution**: Ensure `navigation.js` is in the same directory as HTML files

### Problem: Styling looks broken
**Solution**: Make sure Tailwind CSS CDN link is active (check internet connection)

### Problem: Can't navigate between pages
**Solution**: 
1. Verify JavaScript is enabled in browser
2. Check browser console for errors
3. Ensure all HTML files are in the same directory

### Problem: Pages load slow
**Solution**: Use a local web server instead of opening files directly

## 🚀 Best Practices

1. **Always start from `index.html`** - It has all the entry points
2. **Use keyboard shortcuts** - Alt+Left arrow to go back in browser
3. **Bookmark important pages** - For quick access
4. **Test on different browsers** - For compatibility
5. **Keep all files together** - In the `web/static/` directory

## 📞 Support Resources

- **Documentation**: Read `README.md` for full features
- **Source Code**: Check HTML files for implementation details
- **Navigation Help**: Review `navigation.js` for available functions
- **Browser Console**: Press F12 to see any JavaScript errors

## 🎓 Learning Resources

- **Tailwind CSS**: https://tailwindcss.com/
- **JavaScript Navigation**: Review the onclick handlers in HTML
- **Responsive Design**: Check how pages adapt to different screen sizes

## ✅ Verification Checklist

Before using in production:
- [ ] All pages open correctly
- [ ] Navigation works between all pages
- [ ] Logo click returns to dashboard
- [ ] Mobile view is responsive
- [ ] No console errors (F12)
- [ ] All links are active
- [ ] Buttons work as expected

## 🎉 You're All Set!

Your Medora Hospital Management System is ready to use!

**Start here**: Open `index.html` in your browser

---

**Last Updated**: November 17, 2025
**Version**: 1.0
**Status**: Ready to Use ✓
