function BloodGroupFilter({ selectedBloodGroup, onBloodGroupChange, bloodGroups }) {
  return (
    <select
      id="blood-group-select"
      value={selectedBloodGroup}
      onChange={(e) => onBloodGroupChange(e.target.value)}
      className="blood-group-select"
    >
      <option value="All">All Blood Groups</option>
      {bloodGroups.map((group) => (
        <option key={group} value={group}>
          {group}
        </option>
      ))}
    </select>
  )
}

export default BloodGroupFilter