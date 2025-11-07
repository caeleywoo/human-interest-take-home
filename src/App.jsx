import { useState, useMemo } from 'react'
import './App.css'
import ContributionTypeSelector from './components/ContributionTypeSelector'
import ContributionInput from './components/ContributionInput'
import YTDDisplay from './components/YTDDisplay'
import RetirementImpact from './components/RetirementImpact'
import WhyContribute from './components/WhyContribute'
import Testimonial from './components/Testimonial'

/**
 * Main App Component
 * 
 * Manages the overall state for the 401(k) contribution page:
 * - Contribution type (dollar amount vs percentage)
 * - Contribution value (the actual amount or percentage)
 * - Mock user data (salary, age, YTD contributions)
 */
function App() {
  // Contribution type: 'dollar' or 'percentage'
  const [contributionType, setContributionType] = useState('percentage')
  
  // Contribution value: dollar amount or percentage (0-100)
  const [contributionValue, setContributionValue] = useState(5)
  
  // Mock user data - in a real app, this would come from an API
  const userData = {
    salary: 75000, // Annual salary
    paychecksPerYear: 26, // Bi-weekly paychecks
    currentAge: 30,
    retirementAge: 65,
    ytdContributions: 8750, // Year-to-date contributions (mocked)
    currentContributionRate: 5, // Current percentage contribution
  }

  // Calculate paycheck amount (bi-weekly paychecks)
  const paycheckAmount = useMemo(() => {
    return userData.salary / userData.paychecksPerYear
  }, [userData.salary, userData.paychecksPerYear])

  /**
   * Calculate current contribution per paycheck based on contribution type
   * - Dollar type: returns the dollar amount directly
   * - Percentage type: calculates dollar amount from percentage
   */
  const currentContributionPerPaycheck = useMemo(() => {
    if (contributionType === 'dollar') {
      return contributionValue
    } else {
      // Convert percentage to dollar amount
      return (contributionValue / 100) * paycheckAmount
    }
  }, [contributionType, contributionValue, paycheckAmount])

  /**
   * Calculate annual contribution based on current per-paycheck contribution
   * Multiplies per-paycheck amount by number of paychecks per year
   */
  const annualContribution = useMemo(() => {
    return currentContributionPerPaycheck * userData.paychecksPerYear
  }, [currentContributionPerPaycheck, userData.paychecksPerYear])

  return (
    <div className="app">
      <div className="app-container">
        {/* Header section */}
        <header className="app-header">
          <p className="text-left subtitle">MANAGE YOUR</p>
          <h1 className="text-left">401(k) Contributions.</h1>
        </header>

        {/* Informational section: testimonial and benefits explanation */}
        <div className="info-row">
          <div className="info-col testimonial-col">
            <Testimonial />
          </div>
          <div className="info-col why-contribute-col">
            <WhyContribute />
          </div>
        </div>

        {/* Main interactive content area */}
        <main className="main-content">
          <div className="top-row">
            {/* Left column: Contribution controls */}
            <div className="top-col selector">
              <ContributionTypeSelector
                contributionType={contributionType}
                onTypeChange={setContributionType}
              />
              <br />
              <ContributionInput
                contributionType={contributionType}
                contributionValue={contributionValue}
                onValueChange={setContributionValue}
                paycheckAmount={paycheckAmount}
                currentAge={userData.currentAge}
                retirementAge={userData.retirementAge}
                paychecksPerYear={userData.paychecksPerYear}
              />
            </div>

            {/* Right column: Retirement impact projections */}
            <div className="top-col impact">
              <RetirementImpact
                currentAge={userData.currentAge}
                retirementAge={userData.retirementAge}
                annualContribution={annualContribution}
                currentContributionPerPaycheck={currentContributionPerPaycheck}
                contributionType={contributionType}
                contributionValue={contributionValue}
                paycheckAmount={paycheckAmount}
                paychecksPerYear={userData.paychecksPerYear}
              />
            </div>
          </div>
        </main>

        {/* Full-width section: Year-to-date contributions display */}
        <YTDDisplay
          ytdContributions={userData.ytdContributions}
          annualContribution={annualContribution}
          currentContributionPerPaycheck={currentContributionPerPaycheck}
          paychecksPerYear={userData.paychecksPerYear}
        />
      </div>
    </div>
  )
}

export default App

