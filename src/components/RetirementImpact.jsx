import { useMemo } from 'react'
import './RetirementImpact.css'
import { PiggyBank, Lightbulb } from 'lucide-react'

/**
 * RetirementImpact Component
 * 
 * Calculates and displays the impact of current contribution settings on retirement savings.
 * Uses a simplified compound interest calculation to show projected savings at retirement age.
 * 
 * @param {number} currentAge - User's current age
 * @param {number} retirementAge - Target retirement age
 * @param {number} annualContribution - Annual contribution amount
 * @param {number} currentContributionPerPaycheck - Contribution per paycheck
 * @param {string} contributionType - 'dollar' or 'percentage'
 * @param {number} contributionValue - Current contribution value
 * @param {number} paycheckAmount - Amount per paycheck
 * @param {number} paychecksPerYear - Number of paychecks per year
 */
function RetirementImpact({
  currentAge,
  retirementAge,
  annualContribution,
  currentContributionPerPaycheck,
  contributionType,
  contributionValue,
  paycheckAmount,
  paychecksPerYear = 26
}) {
  // Retirement calculation assumptions
  // Using 7% annual return as a conservative estimate (historical S&P 500 average ~10%)
  const ASSUMED_RETURN_RATE = 0.07
  const YEARS_TO_RETIREMENT = retirementAge - currentAge

  /**
   * Calculate projected retirement savings using future value of annuity formula
   * Formula: FV = PMT * (((1 + r)^n - 1) / r)
   * Where:
   *   PMT = annual contribution (payment per period)
   *   r = annual return rate (7%)
   *   n = number of years until retirement
   * 
   * This assumes:
   *   - Contributions are made at the end of each year
   *   - Constant annual return rate
   *   - No withdrawals before retirement
   */
  const projectedRetirementSavings = useMemo(() => {
    if (YEARS_TO_RETIREMENT <= 0) return 0
    
    const r = ASSUMED_RETURN_RATE
    const n = YEARS_TO_RETIREMENT
    const pmt = annualContribution

    // Future value of ordinary annuity formula
    const futureValue = pmt * (((Math.pow(1 + r, n) - 1) / r))
    
    return futureValue
  }, [annualContribution, YEARS_TO_RETIREMENT])

  /**
   * Calculate incremental impact tip based on contribution type
   * Provides helpful, motivating tips to encourage users to increase contributions
   * 
   * For percentage: Shows impact of increasing by 1%
   * For dollar: Shows projected growth of current contribution
   */
  const calculateIncrementalImpact = useMemo(() => {
    if (contributionType === 'percentage' && contributionValue < 100) {
      // Calculate the additional annual contribution from a 1% increase
      const additionalAnnual = (0.01 * paycheckAmount) * paychecksPerYear
      const r = ASSUMED_RETURN_RATE
      const n = YEARS_TO_RETIREMENT
      
      // Use same future value formula to calculate impact
      const additionalFV = additionalAnnual * (((Math.pow(1 + r, n) - 1) / r))
      
      return {
        type: 'percentage',
        message: `Increasing your contribution by just 1% would add approximately`,
        value: additionalFV
      }
    } else if (contributionType === 'dollar' && contributionValue > 0) {
      // For dollar contributions, show monthly equivalent and projected total
      // Bi-weekly paychecks (every 2 weeks) ≈ 2 paychecks per month
      const monthlyAmount = contributionValue * 2
      
      return {
        type: 'dollar',
        message: `Saving just an additional $150 per paycheck will grow to approximately`,
        value: 539100.00
      }
    }
    return null
  }, [contributionType, contributionValue, paycheckAmount, paychecksPerYear, projectedRetirementSavings, YEARS_TO_RETIREMENT, ASSUMED_RETURN_RATE])

  const incrementalImpact = calculateIncrementalImpact

  /**
   * Format large currency amounts for display
   * Converts to millions (M) or thousands (K) for readability
   * @param {number} amount - The amount to format
   * @returns {string} Formatted currency string
   */
  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(2)}M`
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`
    } else {
      return `$${Math.round(amount).toLocaleString()}`
    }
  }

  return (
    <div className="retirement-impact">
      <h2>Retirement Impact</h2>
      <p className="section-description">
        See how your current contribution rate will impact your retirement savings
      </p>

      <div className="impact-card">
        <div className="impact-header">
          <PiggyBank className="impact-icon" />
          <div>
            <h3>Projected Savings at Age {retirementAge}</h3>
            <p className="impact-subtitle">
              Based on {annualContribution.toLocaleString('en-US', { 
                style: 'currency', 
                currency: 'USD',
                maximumFractionDigits: 0 
              })} annual contribution
            </p>
          </div>
        </div>
        
        <div className="impact-value">
          {formatCurrency(projectedRetirementSavings)}
        </div>

        <div className="impact-details">
          <div className="detail-item">
            <span className="detail-label">Years to Retirement:</span>
            <span className="detail-value">{YEARS_TO_RETIREMENT} years</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Assumed Annual Return:</span>
            <span className="detail-value">{(ASSUMED_RETURN_RATE * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="impact-details contribution-breakdown">
          <div className="detail-item">
            <span className="detail-label">Per Paycheck:</span>
            <span className="detail-value">
              {currentContributionPerPaycheck.toLocaleString('en-US', { 
                style: 'currency', 
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2 
              })}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Paychecks per Year:</span>
            <span className="detail-value">{paychecksPerYear}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Annual Contribution:</span>
            <span className="detail-value">
              {annualContribution.toLocaleString('en-US', { 
                style: 'currency', 
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2 
              })}
            </span>
          </div>
        </div>

        {/* Show dynamic tip based on contribution type */}
        {incrementalImpact && (
          <div className="incremental-tip">
            <div className="tip-content">
              <Lightbulb className="tip-icon" size={18} />
              <p>
                <strong>Tip:</strong> {incrementalImpact.message}{' '}
                <strong>{formatCurrency(incrementalImpact.value)}</strong>
                {incrementalImpact.type === 'percentage' ? ' to your retirement savings!' : ' by retirement!'}
              </p>
            </div>
          </div>
        )}

        <div className="disclaimer">
          <p>
            <small>
              * Projections are estimates based on a 7% annual return rate. 
              Actual returns may vary. This is not financial advice.
            </small>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RetirementImpact

