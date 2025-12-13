# University Complaint Management System (UCMS) - Frontend

A comprehensive React-based frontend for Bahir Dar University's Complaint Management System. This application provides a clean, responsive interface for students, faculty, and staff to submit, track, and manage complaints efficiently.

## Features

### 🏠 Public Features
- **Anonymous Complaint Submission**: Submit complaints without requiring login
- **Complaint Tracking**: Track complaint status using reference numbers
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **University Branding**: Consistent Bahir Dar University color scheme and branding

### 👤 Role-Based Dashboards

#### Complainant Dashboard
- View all submitted complaints
- Track complaint progress with detailed timeline
- Submit new complaints
- Access complaint details and officer comments

#### Officer Dashboard
- Manage complaints for assigned categories
- Update complaint status and add comments
- View priority complaints requiring attention
- Performance metrics and tools

#### Admin Dashboard
- System-wide complaint overview
- Category and department analytics
- Manage all complaints across departments
- System health monitoring

### 🎨 Design Features
- **Bahir Dar University Branding**: Official color palette implementation
- **Clean UI**: Professional, minimalist design
- **Status Indicators**: Color-coded status badges and timeline
- **Interactive Elements**: Hover effects, smooth transitions
- **Accessibility**: Proper contrast ratios and semantic HTML

## Technology Stack

- **React 18**: Modern React with functional components and hooks
- **React Router**: Client-side routing for SPA navigation
- **CSS3**: Custom styling with CSS variables for theming
- **No External UI Libraries**: Pure CSS implementation for full control

## Color Palette

- **Primary Blue**: #1A5276 (Main theme, navbar, buttons)
- **Secondary Blue**: #6EB8FF (Hover states, links, accents)
- **Gold**: #FFD100 (Pending status, highlights, university accent)
- **Green**: #2E7D32 (Success, resolved status)
- **Red**: #E53935 (Errors, rejected status)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ucms-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Demo Accounts

The application includes demo accounts for testing:

- **Complainant**: complainant@bdu.edu.et / password123
- **Officer**: officer@bdu.edu.et / password123  
- **Admin**: admin@bdu.edu.et / password123

### Demo Reference Numbers

For testing the complaint tracking feature:
- UCMS-123456-001 (In Progress)
- UCMS-789012-002 (Resolved)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.js       # Navigation bar with role-based menu
│   ├── ProfileDropdown.js # User profile dropdown
│   ├── SummaryCards.js # Dashboard statistics cards
│   └── ComplaintTable.js # Reusable complaint table
├── pages/              # Page components
│   ├── HomePage.js     # Public landing page
│   ├── LoginPage.js    # Authentication page
│   ├── SubmitComplaintPage.js # Complaint submission form
│   ├── TrackComplaintPage.js # Complaint tracking interface
│   ├── ComplainantDashboard.js # User dashboard
│   ├── OfficerDashboard.js # Officer management interface
│   ├── AdminDashboard.js # Admin system overview
│   └── ComplaintDetailsPage.js # Detailed complaint view
├── App.js              # Main application component
├── index.js           # Application entry point
└── index.css          # Global styles and CSS variables
```

## Key Features Implementation

### Responsive Design
- Mobile-first approach with CSS Grid and Flexbox
- Breakpoints at 768px and 480px for tablet and mobile
- Collapsible navigation and adaptive layouts

### Role-Based Access Control
- Route protection based on user roles
- Dynamic navigation menus
- Role-specific functionality and views

### Real-Time Updates
- Simulated real-time complaint status updates
- Interactive timeline with status changes
- Officer comment system

### Data Management
- Mock API simulation with realistic data
- Local storage for session persistence
- Optimistic UI updates for better UX

## Customization

### Theming
The application uses CSS variables for easy theming. Update the color values in `src/index.css`:

```css
:root {
  --primary-blue: #1A5276;
  --secondary-blue: #6EB8FF;
  --highlight-gold: #FFD100;
  /* ... other variables */
}
```

### Adding New Features
1. Create new components in the `components/` directory
2. Add new pages in the `pages/` directory
3. Update routing in `App.js`
4. Add corresponding CSS files for styling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Bahir Dar University for branding guidelines
- React community for excellent documentation
- Contributors and testers

---

**Note**: This is a frontend-only implementation with mock data. For production use, integrate with a backend API for real data management and authentication.