# 🩸 Community Blood Donor Finder

A React application that helps users find and request blood donors in their community.

## Features ✨

- **Donor Search**: Filter donors by blood group (A+, A-, B+, B-, O+, O-, AB+, AB-)
- **City Search**: Search donors by their city location
- **Availability Sorting**: Sort donors by availability status
- **Request Functionality**: Send requests to available donors with status tracking
- **Summary Dashboard**: View total donors, available donors, and requests sent
- **Loading States**: Spinner animation while fetching data
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## Tech Stack

- **React 19.2.4** - UI Library
- **Vite 8.0.1** - Build tool and dev server
- **CSS3** - Modern styling with gradients and animations
- **JSONPlaceholder API** - Sample donor data source

## Installation

1. Clone the repository:
```bash
git clone https://github.com/fushiguro6286/Blood-Donor-Finder.git
cd Blood-Donor-Finder
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx                 # Main app component
├── App.css                 # Main app styles
├── index.css              # Global styles
├── main.jsx               # Entry point
├── components/
│   ├── DonorCard.jsx      # Individual donor display card
│   ├── donorcard.css      # Donor card styles
│   ├── BloodGroupFilter.jsx # Blood group filter dropdown
│   └── DonorSummary.jsx   # Summary statistics component
```

## How It Works

1. **Data Fetching**: The app fetches user data from JSONPlaceholder API and transforms it into donor objects
2. **Filtering**: Users can filter by blood group, search by city, and sort by availability
3. **Request Tracking**: Clicking "Request Help" button marks a donor as requested
4. **Real-time Updates**: Summary cards update instantly as filters change

## GitHub Pages Deployment

This app is configured to deploy on GitHub Pages at: `https://fushiguro6286.github.io/Blood-Donor-Finder/`

### Configuration:
- Base path is configured in `vite.config.js`: `/Blood-Donor-Finder/`
- dist folder is tracked in git (removed from .gitignore)
- GitHub Pages is set to deploy from `/dist` folder on main branch

## Features in Detail

### Blood Group Filtering
- Dropdown menu with all 8 blood types
- Filter donors in real-time
- Shows "All Blood Groups" option by default

### City Search
- Search by city name
- Case-insensitive matching
- Real-time results

### Availability Sorting
- Checkbox to sort donors by availability
- Available donors appear first
- Updates dynamically

### Request Functionality
- "Request Help" button on each donor card
- Changes to "✅ Request Sent" after clicking
- Button is disabled for unavailable donors
- Tracks total requests in summary

## Styling Features

- **Gradient Backgrounds**: Modern purple/blue gradients
- **Animations**: Hover effects, button ripples, loading spinner
- **Color-coded Blood Types**: 
  - Pink gradient for positive (+) blood types
  - Purple gradient for negative (-) blood types
- **Responsive Grid**: Auto-adjusting card layout
- **Accessibility**: High contrast support, reduced motion support, keyboard navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

---

**Made with ❤️ for the Blood Donation Community**
