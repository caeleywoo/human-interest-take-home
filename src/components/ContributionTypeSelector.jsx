import './ContributionTypeSelector.css'

/**
 * ContributionTypeSelector Component
 * 
 * Allows users to choose between two contribution methods:
 * - Percentage: Contribute a percentage of each paycheck (0-100%)
 * - Fixed Amount: Contribute a fixed dollar amount per paycheck
 * 
 * Features:
 * - Visual button selection with active state
 * - Accessible with proper ARIA attributes
 * - Clear icons and descriptions for each option
 * 
 * @param {string} contributionType - Current selection: 'dollar' or 'percentage'
 * @param {function} onTypeChange - Callback function called when user selects a different type
 */
function ContributionTypeSelector({ contributionType, onTypeChange }) {
  return (
    <div className="contribution-type-selector">
      <h2>Contribution Type</h2>
      <p className="section-description">
        Choose how you want to contribute to your 401(k)
      </p>
      
      <div className="type-options">
        <button
          className={`type-option ${contributionType === 'percentage' ? 'active' : ''}`}
          onClick={() => onTypeChange('percentage')}
          aria-pressed={contributionType === 'percentage'}
        >
          <div className="type-option-icon">%</div>
          <div className="type-option-content">
            <h3>Percentage</h3>
            <p>Contribute a percentage of each paycheck</p>
          </div>
        </button>

        <button
          className={`type-option ${contributionType === 'dollar' ? 'active' : ''}`}
          onClick={() => onTypeChange('dollar')}
          aria-pressed={contributionType === 'dollar'}
        >
          <div className="type-option-icon">$</div>
          <div className="type-option-content">
            <h3>Fixed Amount</h3>
            <p>Contribute a fixed dollar amount per paycheck</p>
          </div>
        </button>
      </div>
    </div>
  )
}

export default ContributionTypeSelector

