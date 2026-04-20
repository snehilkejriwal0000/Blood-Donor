import { useState, useEffect } from 'react'
import './App.css'
import DonorCard from './components/Donorcard'
import BloodGroupFilter from './components/BloodGroupFilter'
import DonorSummary from './components/DonorSummary'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

function App() {
  const [donors, setDonors] = useState([])
  const [filteredDonors, setFilteredDonors] = useState([])
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All')
  const [searchCity, setSearchCity] = useState('')
  const [sortByAvailability, setSortByAvailability] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [requestedDonors, setRequestedDonors] = useState(new Set())

  // Fetch donors from API
  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true)
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const users = await response.json()
        
    
        const donorsData = users.map((user, index) => ({
          id: user.id,
          name: user.name,
          city: user.address?.city || 'Unknown',
          bloodGroup: BLOOD_GROUPS[index % BLOOD_GROUPS.length],
          available: Math.random() > 0.3,
          email: user.email,
          phone: user.phone
        }))
        
        setDonors(donorsData)
        setError(null)
      } catch (err) {
        setError('Failed to fetch donors. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDonors()
  }, [])


  useEffect(() => {
    let result = [...donors]


    if (selectedBloodGroup !== 'All') {
      result = result.filter(donor => donor.bloodGroup === selectedBloodGroup)
    }

    if (searchCity.trim()) {
      result = result.filter(donor =>
        donor.city.toLowerCase().includes(searchCity.toLowerCase())
      )
    }


    if (sortByAvailability) {
      result.sort((a, b) => b.available - a.available)
    }

    setFilteredDonors(result)
  }, [donors, selectedBloodGroup, searchCity, sortByAvailability])

  const handleRequestHelp = (donorId) => {
    setRequestedDonors(prev => new Set(prev).add(donorId))
  }

  const availableDonorsCount = filteredDonors.filter(d => d.available).length

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🩸 Community Blood Donor Finder</h1>
        <p className="header-subtitle">Find and request blood donors in your community</p>
      </header>

      <main className="app-main">
        {/* Filters Section */}
        <section className="filters-section">
          <div className="filter-group">
            <label htmlFor="blood-group-select">Blood Group:</label>
            <BloodGroupFilter
              selectedBloodGroup={selectedBloodGroup}
              onBloodGroupChange={setSelectedBloodGroup}
              bloodGroups={BLOOD_GROUPS}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="city-search">Search City:</label>
            <input
              id="city-search"
              type="text"
              placeholder="e.g., San Francisco"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="city-search-input"
            />
          </div>

          <div className="filter-group checkbox-group">
            <label htmlFor="sort-availability">
              <input
                id="sort-availability"
                type="checkbox"
                checked={sortByAvailability}
                onChange={(e) => setSortByAvailability(e.target.checked)}
              />
              Sort by Availability
            </label>
          </div>
        </section>

        {!loading && !error && (
          <DonorSummary
            totalDonors={filteredDonors.length}
            availableDonors={availableDonorsCount}
            requestedCount={requestedDonors.size}
          />
        )}

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading donors...</p>
          </div>
        )}

        {error && (
          <div className="error-container">
            <p className="error-message">⚠️ {error}</p>
          </div>
        )}


        {!loading && !error && filteredDonors.length === 0 && (
          <div className="no-donors-container">
            <p className="no-donors-message">
              No donors found matching your criteria. Try adjusting your filters.
            </p>
          </div>
        )}

        {!loading && !error && filteredDonors.length > 0 && (
          <div className="donors-grid">
            {filteredDonors.map(donor => (
              <DonorCard
                key={donor.id}
                donor={donor}
                isRequested={requestedDonors.has(donor.id)}
                onRequestHelp={handleRequestHelp}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
