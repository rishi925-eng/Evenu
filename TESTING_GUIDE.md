# Evenuo Testing Guide

## 🚀 Quick Start

### Services
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

### Demo Accounts
- **Host**: host@test.com / password123
- **Guest**: guest@test.com / password123

---

## ✅ Feature Testing Checklist

### 1. Homepage (http://localhost:3000)
- [ ] Hero section displays with gradient background
- [ ] Stats section shows animated icons
- [ ] "Find Spaces Now" button navigates to /search
- [ ] "List Your Space" button navigates to /become-host
- [ ] Features cards display with hover effects
- [ ] "How It Works" section shows 4 numbered steps
- [ ] Testimonials section is visible
- [ ] Footer links work correctly

### 2. Login Page (http://localhost:3000/login)
- [ ] Page has gradient background with light colors
- [ ] Logo displays with gradient text
- [ ] Email and password fields have icons
- [ ] Form validation works (empty fields show error)
- [ ] Demo account cards are visible
- [ ] **Demo Guest Login**: Click "Guest Account" card → Should redirect to guest dashboard
- [ ] **Demo Host Login**: Click "Host Account" card → Should redirect to host dashboard
- [ ] "Sign up" link navigates to /signup
- [ ] Loading spinner shows during login
- [ ] Error messages display with red styling

### 3. Signup Page (http://localhost:3000/signup)
- [ ] Gradient logo at top
- [ ] Role selection cards (Guest/Host) are clickable
- [ ] Selected role highlights with colored border
- [ ] Form has icon-enhanced fields (name, phone, email, password)
- [ ] Password confirmation field validates matching
- [ ] Terms checkbox is required
- [ ] "Sign in" link navigates to /login
- [ ] Loading state shows spinner in button
- [ ] Button text changes based on selected role
- [ ] Success redirects to appropriate dashboard

### 4. Guest Dashboard (http://localhost:3000/guest-dashboard)
**Login first with guest@test.com / password123**

- [ ] Welcome header shows user name
- [ ] Gradient header background displays correctly
- [ ] Logout button works
- [ ] **Stats Cards (4 cards)**:
  - [ ] Total Bookings (blue gradient)
  - [ ] Upcoming Events (green gradient)
  - [ ] Completed (purple gradient)
  - [ ] Total Spent (orange gradient)
- [ ] Stats cards have hover scale effect
- [ ] **Quick Actions (3 buttons)**:
  - [ ] Browse Venues (primary blue)
  - [ ] My Bookings (secondary pink)
  - [ ] Favorites (accent orange)
- [ ] Quick action buttons scale icons on hover
- [ ] Recent Bookings section shows mock data
- [ ] Booking cards have images and status badges
- [ ] "View All" button navigates correctly

### 5. Host Dashboard (http://localhost:3000/host-dashboard)
**Login first with host@test.com / password123**

- [ ] Dashboard loads without errors
- [ ] Host-specific content displays
- [ ] Logout button works
- [ ] Create listing button navigates to /create-listing

### 6. Navigation
- [ ] Navbar appears on all pages
- [ ] Logo links to homepage
- [ ] Navigation items change based on login status
- [ ] Mobile menu works (on small screens)
- [ ] User name displays when logged in
- [ ] Logout button in navbar works

### 7. Responsive Design
Test on different screen sizes:

**Mobile (< 768px)**
- [ ] Homepage hero is single column
- [ ] Stats grid is 2 columns
- [ ] Features grid is single column
- [ ] Login/signup forms are full width
- [ ] Dashboard stats stack vertically

**Tablet (768px - 1024px)**
- [ ] Homepage hero is properly spaced
- [ ] Stats grid is 4 columns
- [ ] Features grid is 2 columns
- [ ] Forms are centered with max-width

**Desktop (> 1024px)**
- [ ] All elements are properly spaced
- [ ] Max widths are applied correctly
- [ ] Hover effects work smoothly

---

## 🎨 UI/UX Verification

### Visual Design
- [ ] Color scheme is consistent (primary: indigo, secondary: pink, accent: orange)
- [ ] Gradients render smoothly
- [ ] Shadows and elevations are appropriate
- [ ] Text is readable with good contrast
- [ ] Icons are properly sized and aligned

### Animations
- [ ] Page load fade-in effects work
- [ ] Hover scale effects are smooth
- [ ] Button hover states are visible
- [ ] Loading spinners animate correctly
- [ ] Staggered animations on stats cards work

### Typography
- [ ] Headings are bold and clear
- [ ] Body text is readable (16px base)
- [ ] Font weights are appropriate
- [ ] Line heights provide good readability

### Interactions
- [ ] All buttons have hover effects
- [ ] Form inputs show focus states
- [ ] Links change color on hover
- [ ] Disabled states are visually clear
- [ ] Click targets are large enough (44px minimum)

---

## 🐛 Known Issues & Limitations

### Current Limitations
1. **Mock Data**: Dashboard uses hardcoded mock data (not from database)
2. **Demo Accounts Only**: Login only works with demo accounts (host@test.com, guest@test.com)
3. **Incomplete Pages**: Some pages like /search, /my-bookings are not fully styled yet
4. **No Real Booking**: Booking functionality not connected to backend
5. **No Image Uploads**: Create listing doesn't upload images yet

### Future Enhancements
- Connect to real PostgreSQL database
- Implement actual booking flow
- Add image upload functionality
- Complete search and filter functionality
- Add payment integration
- Implement review system

---

## 🔍 Debugging Tips

### If Frontend Doesn't Load
```powershell
# Check if Node process is running
Get-Process -Name node

# Restart frontend
cd "C:\Users\lenovo\OneDrive\Desktop\New folder (2)\frontend"
npm run dev
```

### If Backend Isn't Responding
```powershell
# Check backend health
Invoke-RestMethod -Uri "http://localhost:5000/health"

# Restart backend
cd "C:\Users\lenovo\OneDrive\Desktop\New folder (2)\backend"
node app.js
```

### If Styles Don't Apply
1. Hard refresh browser (Ctrl + Shift + R)
2. Clear Tailwind cache: Delete `.next` folder
3. Restart Next.js dev server

### Common Console Errors
- **401 Unauthorized**: Login expired, re-login
- **Network Error**: Backend is down, restart it
- **Hydration Error**: Clear browser cache

---

## 📊 Performance Metrics

### Target Metrics
- **Page Load**: < 2 seconds
- **Time to Interactive**: < 3 seconds
- **Lighthouse Score**: 
  - Performance: > 85
  - Accessibility: > 90
  - Best Practices: > 90
  - SEO: > 90

### Check Performance
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Click "Generate report"
4. Review scores and recommendations

---

## 📝 Test Scenarios

### Scenario 1: New Guest User Journey
1. Open homepage
2. Click "Find Spaces Now"
3. Click "Login" from navigation
4. Use demo guest account
5. Explore guest dashboard
6. Click "Browse Venues"
7. Logout

### Scenario 2: New Host User Journey
1. Open homepage
2. Click "List Your Space"
3. Sign up as Host
4. View host dashboard
5. Click "Create Listing"
6. Fill out form
7. Logout

### Scenario 3: Returning User
1. Go to /login
2. Enter credentials
3. Verify redirect to correct dashboard (host vs guest)
4. Check stats and data persistence
5. Navigate through all sections
6. Logout

---

## 🎯 Acceptance Criteria

### All Pages Must Have:
- [ ] No console errors
- [ ] No broken images
- [ ] All links working
- [ ] Responsive design
- [ ] Loading states for async operations
- [ ] Error handling
- [ ] Smooth animations
- [ ] Accessible colors (WCAG AA)

### Forms Must Have:
- [ ] Input validation
- [ ] Error messages
- [ ] Success feedback
- [ ] Loading states
- [ ] Disabled states during submission
- [ ] Clear labels
- [ ] Placeholders

### Navigation Must:
- [ ] Work on all pages
- [ ] Show active page indicator
- [ ] Display user info when logged in
- [ ] Have working logout
- [ ] Be responsive (mobile menu)

---

## ✨ Quality Checklist

### Before Marking Complete:
- [ ] All test scenarios pass
- [ ] No console errors or warnings
- [ ] All animations smooth (60fps)
- [ ] Forms validate properly
- [ ] Loading states work
- [ ] Error messages display correctly
- [ ] Mobile view works
- [ ] Tablet view works
- [ ] Desktop view works
- [ ] All demo accounts work
- [ ] Navigation is intuitive
- [ ] Colors are consistent
- [ ] Typography is readable
- [ ] Spacing is uniform
- [ ] Performance is acceptable

---

**Last Updated**: January 2025
**Tested By**: Development Team
**Status**: ✅ Ready for Testing
