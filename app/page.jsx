const projects = [
  { title: "Exotic & Performance Vehicles", sub: "High-end vehicle care, shop presentation, and performance-focused work.", img: "/images/hero-mclarens.png" },
  { title: "Lamborghini Service & Inspection", sub: "Exotic service, inspection, and premium shop support.", img: "/images/lamborghini-lift.png" },
  { title: "Volkswagen GTI Diagnostics", sub: "European diagnostics, maintenance, and repair work.", img: "/images/gti-shop.png" },
  { title: "Performance Engine Work", sub: "Performance hardware, engine bay work, and custom upgrades.", img: "/images/twin-turbo.png" },
];

const services = [
  ["Collision Repair", "Body repair, panel replacement, accident support, and insurance claim assistance."],
  ["Performance Upgrades", "Exhaust, intake, suspension, tuning support, custom installs, and build planning."],
  ["Diagnostics", "Warning lights, electrical issues, drivability problems, leaks, and troubleshooting."],
  ["Maintenance", "Oil service, brakes, cooling systems, tires, wheels, and routine repairs."],
  ["Powder Coating", "Wheel refinishing and custom finishes with clean project presentation."],
];

const reviews = [
  ["Nick A.", "Very thorough, quality work, and knowledgeable with performance, body panels, and insurance."],
  ["NiCola D.", "Fixed my BMW quickly for a fraction of what the dealership quoted. Friendly, honest, and knowledgeable."],
  ["Alex L.", "Premier body shop around Coatesville. Knowledgeable, trustworthy, and easy to work with."],
  ["James M.", "Worked directly with my insurance company, kept me updated, and made the process easy."],
];

export default function Page() {
  return (
    <main>
      <nav className="nav">
        <div className="brand">
          <span>BJ'S</span>
          <small>PERFORMANCE</small>
        </div>

        <div className="links">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
          <a className="phone" href="tel:4845472744">(484) 547-2744</a>
          <a className="btn small" href="#estimate">Get Estimate</a>
        </div>
      </nav>

      <section className="hero">
        <div className="shade"></div>

        <div className="heroText">
          <p className="eyebrow">Coatesville, PA • Collision • Repair • Performance</p>

          <h1>
            WHERE PERFORMANCE
            <br />
            <span>MEETS PRECISION.</span>
          </h1>

          <p className="lead">
            From collision repair and insurance claims to performance upgrades and maintenance,
            BJ&apos;s Performance delivers quality workmanship backed by trusted customer service.
          </p>

          <div className="actions">
            <a className="btn" href="#estimate">Get an Estimate</a>
            <a className="btn ghost" href="tel:4845472744">Call (484) 547-2744</a>
          </div>

          <div className="trust">
            <div><b>4.4★</b><span>Google Rating</span></div>
            <div><b>50+</b><span>Google Reviews</span></div>
            <div><b>807</b><span>Merchant St</span></div>
          </div>
        </div>
      </section>

      <section className="strip">
        <div><b>Expert Technicians</b><span>Performance-minded repairs</span></div>
        <div><b>Insurance Support</b><span>Help through the claim process</span></div>
        <div><b>European Specialists</b><span>BMW, VW, exotics and more</span></div>
        <div><b>Fast Turnaround</b><span>Clear updates and quality work</span></div>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow red">Featured Projects</p>
        <h2>BUILT. REPAIRED. PERFECTED.</h2>

        <div className="grid projects">
          {projects.map((project) => (
            <article className="card" key={project.title}>
              <img src={project.img} alt={project.title} />
              <div>
                <h3>{project.title}</h3>
                <p>{project.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section services">
        <p className="eyebrow red">Our Services</p>
        <h2>FULL SERVICE. TOP QUALITY.</h2>

        <div className="serviceGrid">
          {services.map(([title, description]) => (
            <div className="service" key={title}>
              <span>▣</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#estimate">Learn more →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="video">
        <div className="videoBox">
          <iframe
            src="https://www.youtube.com/embed/DVJByGtEykA"
            title="Inside BJ's Performance"
            allowFullScreen
          ></iframe>
        </div>

        <div>
          <p className="eyebrow red">Take a Look</p>
          <h2>INSIDE BJ&apos;S PERFORMANCE</h2>

          <p>
            Go behind the scenes at BJ&apos;s Performance and see the work, craftsmanship,
            and attention to detail that go into every repair, restoration, and performance build.
          </p>

          <a
            className="btn ghost"
            href="https://www.youtube.com/watch?v=DVJByGtEykA"
            target="_blank"
          >
            Watch on YouTube
          </a>
        </div>
      </section>

      <section id="reviews" className="section">
        <p className="eyebrow red center">What Customers Say</p>

        <div className="reviews">
          {reviews.map(([name, quote]) => (
            <blockquote key={name}>
              <div className="stars">★★★★★</div>
              <p>“{quote}”</p>
              <cite>— {name}</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="estimate" className="estimate">
        <div>
          <p className="eyebrow red">Request Estimate</p>
          <h2>READY TO START YOUR PROJECT?</h2>
          <p>
            Use this form as the lead intake concept. Before launch, connect it to Brandon&apos;s preferred email.
          </p>
        </div>

        <form>
          <input placeholder="Name" />
          <input placeholder="Phone" />
          <input placeholder="Email" />
          <input placeholder="Year / Make / Model" />

          <select>
            <option>Service Needed</option>
            <option>Collision Repair</option>
            <option>Performance Upgrade</option>
            <option>Diagnostics</option>
            <option>Maintenance</option>
            <option>Insurance Claim</option>
          </select>

          <textarea placeholder="Tell us what you need..." rows="4"></textarea>
          <button className="btn" type="button">Send Request</button>
        </form>
      </section>

      <footer id="contact">
        <div className="brand">
          <span>BJ'S</span>
          <small>PERFORMANCE</small>
        </div>

        <div>
          <h4>Contact</h4>
          <p>807 Merchant St<br />Coatesville, PA 19320</p>
          <p><a href="tel:4845472744">(484) 547-2744</a></p>
        </div>

        <div>
          <h4>Hours</h4>
          <p>Monday – Friday: 9:30 AM – 5:00 PM<br />Saturday: Closed<br />Sunday: Closed</p>
        </div>

        <div>
          <h4>Social</h4>
          <p>Instagram • YouTube • Google Reviews</p>
          <a
            className="btn small"
            href="https://www.google.com/maps/search/?api=1&query=807+Merchant+St+Coatesville+PA+19320"
            target="_blank"
          >
            Get Directions
          </a>
        </div>
      </footer>

      <div className="mobileBar">
        <a href="tel:4845472744">Call</a>
        <a href="#estimate">Estimate</a>
        <a href="https://www.google.com/maps/search/?api=1&query=807+Merchant+St+Coatesville+PA+19320">
          Directions
        </a>
      </div>
    </main>
  );
}