function DonorSummary({ totalDonors, availableDonors, requestedCount }) {
  return (
    <div className="donor-summary">
      <div className="summary-card">
        <div className="summary-card-number">{totalDonors}</div>
        <div className="summary-card-label">Total Donors</div>
      </div>

      <div className="summary-card available">
        <div className="summary-card-number">{availableDonors}</div>
        <div className="summary-card-label">Available Now</div>
      </div>

      <div className="summary-card requested">
        <div className="summary-card-number">{requestedCount}</div>
        <div className="summary-card-label">Requests Sent</div>
      </div>
    </div>
  )
}

export default DonorSummary