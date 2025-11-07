import './WhyContribute.css'
import { CheckCircle2 } from 'lucide-react'

/**
 * WhyContribute Component
 * 
 * Displays a brief, friendly explanation of why contributing to a 401(k) is valuable.
 * Rendered as a list of benefits with checkmark icons to make the information
 * easy to scan and understand.
 * 
 * Benefits covered:
 * - Tax advantages
 * - Employer matching
 * - Compound growth
 * - Financial security
 */
function WhyContribute() {
  return (
    <section className="why-contribute" aria-labelledby="why-contribute-title">
      <h2 id="why-contribute-title">Why should you contribute to your 401(k)?</h2>

      <ul className="benefits-list">
        <li className="benefit-item">
          <CheckCircle2 className="icon" aria-hidden />
          <div className="benefit-content">
            <strong>Tax advantages that help your money grow faster:</strong> Traditional 401(k) contributions are made before taxes, reducing your taxable income today. Roth 401(k) contributions grow tax-free, so you won't owe taxes when you withdraw in retirement.
          </div>
        </li>

        <li className="benefit-item">
          <CheckCircle2 className="icon" aria-hidden />
          <div className="benefit-content">
            <strong>Free money from your employer match:</strong> If your employer offers a match, contributing ensures you’re not leaving that money on the table.
              Every dollar matched is an instant 100% return on your contribution.
          </div>
        </li>

        <li className="benefit-item">
          <CheckCircle2 className="icon" aria-hidden />
          <div className="benefit-content">
            <strong>Compound growth over time:</strong> The earlier you start, the more your savings can build on itself through compound interest — small, consistent contributions today can grow into a substantial nest egg by retirement.
          </div>
        </li>

        <li className="benefit-item">
          <CheckCircle2 className="icon" aria-hidden />
          <div className="benefit-content">
            <strong>Peace of mind for the future:</strong> A 401(k) helps you plan ahead so you can focus on what matters most today. Even modest contributions now can make a big difference in your long-term financial security.
          </div>
        </li>
      </ul>
    </section>
  )
}

export default WhyContribute


