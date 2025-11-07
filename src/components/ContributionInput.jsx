import { useState, useEffect } from 'react'
import './ContributionInput.css'

/**
 * ContributionInput Component
 * 
 * Provides an intuitive interface for users to set their contribution:
 * - For percentage: Shows a slider (0-100%) and text input
 * - For dollar amount: Shows a slider and text input with dollar formatting
 * 
 * Features:
 * - Real-time validation and formatting
 * - Shows equivalent values (percentage ↔ dollar amount)
 * - Accessible form controls with proper labels
 * 
 * @param {string} contributionType - 'dollar' or 'percentage'
 * @param {number} contributionValue - Current contribution value
 * @param {function} onValueChange - Callback when value changes
 * @param {number} paycheckAmount - Amount per paycheck (for calculations)
 * @param {number} currentAge - User's current age (optional, defaults to 30)
 * @param {number} retirementAge - Target retirement age (optional, defaults to 65)
 * @param {number} paychecksPerYear - Number of paychecks per year (optional, defaults to 26)
 */
function ContributionInput({ 
  contributionType, 
  contributionValue, 
  onValueChange, 
  paycheckAmount,
  currentAge = 30,
  retirementAge = 65,
  paychecksPerYear = 26
}) {
  // Local state for input field (to allow typing)
  const [inputValue, setInputValue] = useState(contributionValue.toString())

  // Update input when contributionValue changes externally
  useEffect(() => {
    setInputValue(contributionValue.toString())
  }, [contributionValue])

  /**
   * Get input configuration based on contribution type
   * Returns min, max, step, and display properties for the input controls
   */
  const getInputConfig = () => {
    if (contributionType === 'percentage') {
      return {
        min: 0,
        max: 100, // Maximum: 100% of paycheck
        step: 0.1, // Allows decimal percentages (e.g., 5.5%)
        unit: '%',
        label: 'Contribution Percentage',
        description: `Select the percentage of each paycheck to contribute`,
      }
    } else {
      // Dollar amount: maximum is 100% of paycheck amount
      const maxDollar = Math.floor(paycheckAmount)
      return {
        min: 0,
        max: maxDollar,
        step: 10, // $10 increments for dollar amounts
        unit: '$',
        label: 'Contribution Amount',
        description: `Select the dollar amount to contribute per paycheck`,
      }
    }
  }

  const config = getInputConfig()

  /**
   * Handle slider value change
   * Updates both the parent state and local input field state
   */
  const handleSliderChange = (e) => {
    const newValue = parseFloat(e.target.value)
    onValueChange(newValue)
    // Format input field based on contribution type (percentage shows 1 decimal)
    setInputValue(newValue.toFixed(contributionType === 'percentage' ? 1 : 0))
  }

  /**
   * Handle text input changes with real-time validation
   * Allows users to type freely but clamps values to valid range
   */
  const handleInputChange = (e) => {
    const value = e.target.value
    setInputValue(value)

    // Allow empty input or negative sign while typing
    if (value === '' || value === '-') {
      return
    }

    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      // Clamp value to valid range (min to max)
      const clampedValue = Math.max(config.min, Math.min(config.max, numValue))
      onValueChange(clampedValue)
    }
  }

  /**
   * Handle input blur event - format and validate final value
   * Ensures the input always has a valid value when user finishes editing
   */
  const handleInputBlur = () => {
    const numValue = parseFloat(inputValue)
    if (isNaN(numValue) || numValue < config.min) {
      // Reset to minimum if invalid or too low
      onValueChange(config.min)
      setInputValue(config.min.toString())
    } else if (numValue > config.max) {
      // Reset to maximum if too high
      onValueChange(config.max)
      setInputValue(config.max.toString())
    } else {
      // Format the valid value appropriately
      setInputValue(numValue.toFixed(contributionType === 'percentage' ? 1 : 0))
    }
  }

  /**
   * Format value for display in slider labels
   * Formats percentage with 1 decimal, dollar amounts as integers
   */
  const formatValue = (value) => {
    if (contributionType === 'percentage') {
      return `${value.toFixed(1)}%`
    } else {
      return `$${Math.round(value).toLocaleString()}`
    }
  }

  /**
   * Calculate what percentage a dollar amount represents
   * Only shown when dollar amount contribution type is selected
   */
  const dollarAsPercentage = contributionType === 'dollar' 
    ? ((contributionValue / paycheckAmount) * 100).toFixed(1)
    : null

  /**
   * Calculate dollar amount when percentage is selected
   * Helps users understand the actual dollar impact of their percentage choice
   */
  const percentageAsDollar = contributionType === 'percentage'
    ? (contributionValue / 100) * paycheckAmount
    : null

  return (
    <div className="contribution-input">
      <div className="input-header">
        <h2>{config.label}</h2>
        <p className="section-description">{config.description}</p>
      </div>

      <div className="input-container">
        {/* Slider input */}
        <div className="slider-wrapper">
          <input
            type="range"
            min={config.min}
            max={config.max}
            step={config.step}
            value={contributionValue}
            onChange={handleSliderChange}
            className="contribution-slider"
            aria-label={config.label}
          />
          <div className="slider-labels">
            <span>{formatValue(config.min)}</span>
            <span>{formatValue(config.max)}</span>
          </div>
        </div>

        {/* Text input */}
        <div className="text-input-wrapper">
          <label htmlFor="contribution-input" className="input-label">
            Enter {contributionType === 'percentage' ? 'percentage' : 'amount'}:
          </label>
          <div className="input-with-unit">
            {contributionType === 'dollar' && <span className="unit-prefix">$</span>}
            <input
              id="contribution-input"
              type="number"
              min={config.min}
              max={config.max}
              step={config.step}
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              className="contribution-text-input"
            />
            {contributionType === 'percentage' && <span className="unit-suffix">%</span>}
          </div>
        </div>

        {/* Display current selection */}
        <div className="current-selection">
          <div className="selection-display">
            <span className="selection-label">Current Selection:</span>
            <span className="selection-value">{formatValue(contributionValue)}</span>
          </div>
          {dollarAsPercentage && (
            <div className="selection-context">
              ({dollarAsPercentage}% of your ${paycheckAmount.toFixed(0)} paycheck)
            </div>
          )}
          {percentageAsDollar && (
            <div className="selection-context">
              (${percentageAsDollar.toFixed(2)} per paycheck)
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ContributionInput

