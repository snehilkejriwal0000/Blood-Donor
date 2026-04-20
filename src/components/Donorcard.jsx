import './donorcard.css'

function DonorCard({ donor, isRequested, onRequestHelp }) {
  return (
    <div className="donor-card">
      <div className="donor-header">
        <h3 className="donor-name">{donor.name}</h3>
        <span className={`blood-group-badge ${donor.bloodGroup.replace('+', 'plus').replace('-', 'minus')}`}>
          {donor.bloodGroup}
        </span>
      </div>

      <div className="donor-info">
        <div className="info-item">
          <span className="info-label">📍 City:</span>
          <span className="info-value">{donor.city}</span>
        </div>
        <div className="info-item">
          <span className="info-label">📞 Phone:</span>
          <span className="info-value">{donor.phone}</span>
        </div>
        <div className="info-item">
          <span className="info-label">📧 Email:</span>
          <span className="info-value email">{donor.email}</span>
        </div>
      </div>

      <div className="donor-availability">
        <span className={`availability-badge ${donor.available ? 'available' : 'unavailable'}`}>
          {donor.available ? '✅ Available' : '❌ Unavailable'}
        </span>
      </div>

      <button
        className={`request-button ${isRequested ? 'requested' : 'available'}`}
        onClick={() => onRequestHelp(donor.id)}
        disabled={isRequested || !donor.available}
      >
        {isRequested ? '✅ Request Sent' : donor.available ? 'Request Help' : 'Not Available'}
      </button>
    </div>
  )
}

export default DonorCard