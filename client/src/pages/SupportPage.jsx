export function SupportPage() {
  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Support hub</p>
          <h2>Get answers fast, send feedback clearly, and keep your flow moving.</h2>
          <p>
            Whether you hit a bug, want a feature, or just need quick guidance, this section keeps
            support pathways tidy.
          </p>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Response path</p>
            <h3>Product + support</h3>
            <p>Use the right channel so questions and ideas land with the right team quickly.</p>
          </article>
        </div>
      </section>

      <section className="support-grid">
        <article className="support-card">
          <p className="eyebrow">Help Desk</p>
          <h3>Direct support</h3>
          <p>For account issues or blocking bugs, reach the team here.</p>
          <a href="mailto:support@fitnesstracker.local">support@fitnesstracker.local</a>
        </article>
        <article className="support-card">
          <p className="eyebrow">FAQs</p>
          <h3>Best starting point</h3>
          <p>Use the dashboard for overview, then log workouts, meals, and body metrics daily.</p>
        </article>
        <article className="support-card">
          <p className="eyebrow">Feedback</p>
          <h3>Share product ideas</h3>
          <p>Send feature requests, usability pain points, or coaching ideas to the product team.</p>
        </article>
        <article className="support-card">
          <p className="eyebrow">Bug reports</p>
          <h3>Make issues reproducible</h3>
          <p>Include the page, the action you took, and the error message you saw.</p>
        </article>
      </section>
    </div>
  );
}
