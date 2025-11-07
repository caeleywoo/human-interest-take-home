import './YTDDisplay.css'
import { BarChart3, Wallet, Target } from 'lucide-react'

/**
 * YTDDisplay Component
 * 
 * Displays year-to-date contribution information:
 * - Total YTD contributions
 * - Projected annual contribution based on current settings
 * - Contribution per paycheck
 * 
 * @param {number} ytdContributions - Year-to-date contributions (mocked)
 * @param {number} annualContribution - Projected annual contribution with current settings
 * @param {number} currentContributionPerPaycheck - Contribution per paycheck
 * @param {number} paychecksPerYear - Number of paychecks per year
 */
function YTDDisplay({ 
  ytdContributions, 
  annualContribution, 
  currentContributionPerPaycheck,
  paychecksPerYear 
}) {
  // Calculate projected year-end total
  // Simplified calculation: assumes we're halfway through the year
  // In a production app, this would use actual dates to calculate remaining paychecks
  const remainingPaychecks = Math.floor(paychecksPerYear / 2)
  const projectedYearEnd = ytdContributions + (currentContributionPerPaycheck * remainingPaychecks)

  return (
    <div className="ytd-display">
      <h2>Your Contributions</h2>
      
      <div className="ytd-cards">
        {/* Year-to-Date Card - shows actual contributions made so far this year */}
        <div className="ytd-card">
          <div className="card-header">
            <BarChart3 className="card-icon" />
            <h3>Year-to-Date</h3>
          </div>
          <div className="card-value">
            ${ytdContributions.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })}
          </div>
          <p className="card-description">
            Total contributions made this year
          </p>
        </div>

        {/* Per Paycheck Card - shows the selected contribution per paycheck */}
        <div className="ytd-card">
          <div className="card-header">
            <Wallet className="card-icon" />
            <h3>Per Paycheck</h3>
          </div>
          <div className="card-value">
            ${currentContributionPerPaycheck.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })}
          </div>
          <p className="card-description">
            Amount contributed each paycheck
          </p>
        </div>

        {/* Projected Annual Card - shows annual contribution based on current settings */}
        <div className="ytd-card highlight">
          <div className="card-header">
            <Target className="card-icon" />
            <h3>Projected Annual</h3>
          </div>
          <div className="card-value">
            ${annualContribution.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })}
          </div>
          <p className="card-description">
            Based on your current contribution rate
          </p>
        </div>
      </div>
    </div>
  )
}

export default YTDDisplay

