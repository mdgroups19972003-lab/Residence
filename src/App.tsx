import React from "react";
import "./style.css";

const App: React.FC = () => {
  return (
    <>
      <header id="home" className="hero">
        <div className="nav-wrapper">
          <div className="logo">Green Valley Residents Association</div>
          <button className="nav-toggle" aria-label="Toggle navigation">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#facilities">Facilities</a>
            <a href="#committee">Committee</a>
            <a href="#residents">Residents</a>
            <a href="#bylaws">Bylaws</a>
            <a href="#services">Services</a>
            <a href="#announcements">Announcements</a>
            <a href="#gallery">Gallery</a>
            <a href="#location">Location</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="hero-content">
          <p className="eyebrow">Taliparamba · Kannur · Kerala</p>
          <h1>Green Valley Residents Association</h1>
          <p className="tagline">
            A peaceful community of families in Taliparamba, Kerala nurtured by
            greenery, shared responsibility, and year-round celebrations.
          </p>
          <p>
            Since 2018 we have cared for 64 independent homes with reliable civic
            support, strong security, and a culture of cooperation among
            neighbors.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#about">
              Know Our Community
            </a>
            <a className="btn secondary" href="#bylaws">
              View Bylaws &amp; Rules
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section about">
          <div className="section-header">
            <h2>About the Association</h2>
            <p>
              Green Valley Residents Association sits near Taliparamba town in
              Kannur district. The layout brings together families who value open
              streets, planned services, and transparent governance.
            </p>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <h3>Community Snapshot</h3>
              <ul>
                <li>
                  <strong>Location:</strong> Taliparamba, Kannur, Kerala
                </li>
                <li>
                  <strong>Homes:</strong> 64 independent houses
                </li>
                <li>
                  <strong>Founded:</strong> 2018
                </li>
                <li>
                  <strong>Main Streets:</strong> Valley Road &amp; River West Lane
                </li>
              </ul>
            </article>
            <article className="about-card">
              <h3>Objectives</h3>
              <ul className="check-list">
                <li>Promote safe and peaceful living.</li>
                <li>Maintain roads, street lights, and waste collection.</li>
                <li>Organize cultural, sports, and environmental events.</li>
                <li>Ensure transparency and cooperation among residents.</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="facilities" className="section facilities">
          <div className="section-header">
            <h2>Facilities &amp; Services</h2>
            <p>Investments in shared infrastructure keep families comfortable every day.</p>
          </div>
          <div className="card-grid">
            <article className="facility-card">
              <div className="icon-circle">🛡️</div>
              <h3>Gated Entrance &amp; Security</h3>
              <p>24x7 access control with visitor logs and night patrol.</p>
            </article>
            <article className="facility-card">
              <div className="icon-circle">💡</div>
              <h3>Street Lighting</h3>
              <p>Energy efficient LED and solar poles across all lanes.</p>
            </article>
            <article className="facility-card">
              <div className="icon-circle">🗑️</div>
              <h3>Waste Collection</h3>
              <p>Doorstep segregation with weekly compost pit maintenance.</p>
            </article>
            <article className="facility-card">
              <div className="icon-circle">🚧</div>
              <h3>Internal Roads &amp; Drainage</h3>
              <p>Well-drained bitumen roads resurfaced every two years.</p>
            </article>
            <article className="facility-card">
              <div className="icon-circle">🎠</div>
              <h3>Play Area &amp; Park</h3>
              <p>Central park with children play equipment and outdoor gym.</p>
            </article>
            <article className="facility-card">
              <div className="icon-circle">🎥</div>
              <h3>CCTV Surveillance</h3>
              <p>High-definition cameras at entrances and key junctions.</p>
            </article>
          </div>
        </section>

        <section id="committee" className="section committee">
          <div className="section-header">
            <h2>Association Committee</h2>
            <p>
              Volunteer leaders coordinate maintenance, events, and finances for the common
              good.
            </p>
          </div>
          <div className="card-grid three">
            <article className="committee-card">
              <h3>Meera Raghavan</h3>
              <p className="role">President</p>
              <p className="contact">📞 +91 98470 11111</p>
              <p className="contact">✉️ president@gvra.in</p>
            </article>
            <article className="committee-card">
              <h3>Rohit Chandran</h3>
              <p className="role">Secretary</p>
              <p className="contact">📞 +91 98470 22222</p>
              <p className="contact">✉️ secretary@gvra.in</p>
            </article>
            <article className="committee-card">
              <h3>Anitha Menon</h3>
              <p className="role">Treasurer</p>
              <p className="contact">📞 +91 98470 33333</p>
              <p className="contact">✉️ accounts@gvra.in</p>
            </article>
          </div>
          <div className="executive">
            <h4>Executive Members</h4>
            <p> Lakshmi P. · Ajay Varma · Binu Mathew · Kavya R. · Sunil Raj · Devika Nair </p>
          </div>
        </section>

        <section id="residents" className="section residents">
          <div className="section-header">
            <h2>Our Community Houses</h2>
            <p>
              Green Valley consists of 64 independent houses organized on two calm avenues.
              Members look out for one another through a friendly neighborhood watch.
            </p>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>House No</th>
                  <th>Owner Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>GV-01</td>
                  <td>Sajith &amp; Nisha</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-07</td>
                  <td>Dr. Joseph</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-12</td>
                  <td>Fathima Beevi</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-19</td>
                  <td>Arun &amp; Neethu</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-28</td>
                  <td>Raghavendra</td>
                  <td>Vacant</td>
                </tr>
                <tr>
                  <td>GV-33</td>
                  <td>Ravi Kumar</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-41</td>
                  <td>Divya &amp; Suresh</td>
                  <td>Occupied</td>
                </tr>
                <tr>
                  <td>GV-55</td>
                  <td>Jacob Mathew</td>
                  <td>Vacant</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="bylaws" className="section bylaws">
          <div className="section-header">
            <h2>Bylaws &amp; Community Guidelines</h2>
            <p>
              Rules protect shared spaces, define responsibilities, and ensure services work
              for everyone.
            </p>
          </div>
          <div className="bylaws-grid">
            <article>
              <h3>General Rules</h3>
              <ul>
                <li>Quiet hours from 10:00 PM to 6:00 AM to maintain calm streets.</li>
                <li>Parking only in allotted areas and visitor bays.</li>
                <li>Pets must be leashed in public zones; owners clear up immediately.</li>
                <li>Respect security staff and committee directions during events.</li>
              </ul>
            </article>
            <article>
              <h3>Waste &amp; Environment</h3>
              <ul>
                <li>Segregate dry, wet, and sanitary waste before pickup at 7:30 AM.</li>
                <li>Encourage cloth bags and reduction of single-use plastic.</li>
                <li>Participate in quarterly tree plantation and clean-up drives.</li>
                <li>Report leaking taps or excess water use immediately.</li>
              </ul>
            </article>
          </div>
          <a className="btn primary outline" href="#">
            Download Bylaws (PDF)
          </a>
        </section>

        <section id="services" className="section services">
          <div className="section-header">
            <h2>Local Service Providers</h2>
            <p>Trusted technicians are a phone call away for everyday maintenance.</p>
          </div>
          <div className="card-grid">
            <article className="service-card">
              <span className="badge">Available</span>
              <h3>Electrician</h3>
              <p className="tech">Abdul Salam</p>
              <p>Wiring checks, inverter support, appliance installation.</p>
              <p className="contact">📞 +91 98472 11881</p>
            </article>
            <article className="service-card">
              <span className="badge alt">On Call</span>
              <h3>Plumber</h3>
              <p className="tech">Mahesh K.</p>
              <p>Leak fixes, motor maintenance, bathroom fittings.</p>
              <p className="contact">📞 +91 98950 22771</p>
            </article>
            <article className="service-card">
              <span className="badge">Available</span>
              <h3>Carpenter</h3>
              <p className="tech">Ranjith V.</p>
              <p>Custom cabinets, repairs, modular upgrades.</p>
              <p className="contact">📞 +91 80899 77442</p>
            </article>
            <article className="service-card">
              <span className="badge alt">On Call</span>
              <h3>Building Contractor</h3>
              <p className="tech">Meters Builders</p>
              <p>Renovations, waterproofing, terrace add-ons.</p>
              <p className="contact">📞 +91 81290 66003</p>
            </article>
          </div>
          <p className="note">
            In future, this section will allow service providers to register and receive job
            requests online.
          </p>
        </section>

        <section id="announcements" className="section announcements">
          <div className="section-header">
            <h2>Announcements &amp; Notices</h2>
            <p>Updates about meetings, maintenance, and celebrations.</p>
          </div>
          <div className="notice-board">
            <article className="notice">
              <p className="date">01 Feb 2025</p>
              <h3>Monthly General Body Meeting</h3>
              <p>
                Scheduled on 5 February at 5:00 PM in the park gazebo. Agenda includes
                security upgrades.
              </p>
            </article>
            <article className="notice">
              <p className="date">29 Jan 2025</p>
              <h3>Water Supply Interruption</h3>
              <p>
                Kerala Water Authority maintenance on 10 February, 9:00 AM to 11:00 AM.
                Store sufficient water.
              </p>
            </article>
            <article className="notice">
              <p className="date">25 Jan 2025</p>
              <h3>Onam Celebrations</h3>
              <p>
                Registrations open for cultural programs. Deadline 12 August, practice
                begins mid July.
              </p>
            </article>
            <article className="notice">
              <p className="date">22 Jan 2025</p>
              <h3>Tree Plantation Drive</h3>
              <p>
                Gather on 15 February at 7:00 AM near the park entrance for sapling
                distribution.
              </p>
            </article>
          </div>
        </section>

        <section id="gallery" className="section gallery">
          <div className="section-header">
            <h2>Community Moments</h2>
            <p>Snapshots of celebrations, drives, and friendly competitions.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-tile">Onam 2024</div>
            <div className="gallery-tile">Tree Plantation</div>
            <div className="gallery-tile">Monsoon Walkathon</div>
            <div className="gallery-tile">Christmas Lights</div>
            <div className="gallery-tile">Youth Cricket Finals</div>
            <div className="gallery-tile">Senior Citizens Day</div>
          </div>
        </section>

        <section id="location" className="section location">
          <div className="section-header">
            <h2>Location</h2>
            <p>Near Government Hospital, Taliparamba, Kannur, Kerala - 670141</p>
          </div>
          <div className="map-placeholder">Google Map Embed Placeholder</div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-header">
            <h2>Contact the Association</h2>
            <p>Send us a message for membership queries, facility suggestions, or collaborations.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <p>
                <strong>Email:</strong> greenvalleyassociation@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> +91 98XXXXXX10
              </p>
              <p>
                <strong>Office Hours:</strong> 9:00 AM - 6:00 PM (Mon - Sat)
              </p>
            </div>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for contacting Green Valley Residents Association.");
              }}
            >
              <label>
                Name
                <input type="text" name="name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" required />
              </label>
              <label>
                Message
                <textarea name="message" rows={4} required></textarea>
              </label>
              <button type="submit" className="btn primary">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Green Valley Residents Association</p>
        <p>Designed for Green Valley Residents Association - Kerala</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </footer>
    </>
  );
};

export default App;
