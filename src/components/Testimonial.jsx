import './Testimonial.css'

/**
 * Testimonial Component
 * 
 * Displays a customer testimonial with large stylized quotation marks
 * positioned behind the text, creating a modern overlap effect.
 * 
 * Features:
 * - Large decorative quotation mark using accent color
 * - Real-world success story to inspire users
 * - Responsive design that stacks on mobile
 */
function Testimonial() {
  return (
    <section className="testimonial" aria-label="Customer testimonial">
      <div className="testimonial-box">
        <div className="quote-mark quote-mark-left">"</div>
        <div className="testimonial-content">
          <p className="testimonial-text">
            I never thought I'd be able to comfortably retire with over $1.2 million, 
            but starting to contribute to my 401(k) in my late 20s made all the difference. 
            Those small contributions I barely noticed back then have grown into something 
            I never imagined possible.
          </p>
          <p className="testimonial-author">— Caeley W., Retired at 62</p>
        </div>
      </div>
    </section>
  )
}

export default Testimonial

