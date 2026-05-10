import React from "react";


const HomeProject = () => {
  const Rating = 4;

  const stars = [];

  for (let i = 0; i < 5; i++) {
    if (i < Rating) {
      stars.push(<i key={i} className="fa-solid fa-star"></i>);
    } else {
      stars.push(<i key={i} className="fa-regular fa-star"></i>);
    }
  }

  return (
    <>
      <h1>Trending Projects</h1>
      <section className="results-section results--grid">
        {/* <!-- Repeat the following profile section for each item --> */}

        <div className="profile">
          <div className="profile__image">
            <img
  src="https://picsum.photos/id/1/300/200"
  alt="Project"
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>E-Challan Collection System</h3>
            <p className="profile__info__extra">
              E-challan pay by an effective way is a web-portal which will help
              the government in improving the e- challan collection.
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>

        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=2"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>Smart Fridge</h3>
            <p className="profile__info__extra">
              A Smart Fridge that uses Computer Vision to log in food, keeps
              user updated by SMS, and provide recommendations..
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=3"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>Integrated Dumbbell</h3>
            <p className="profile__info__extra">
              The dumbbell that's not dumb! Rep counting has never been easier!
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=4"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>Autonomous Airplane Pushback Vehicle</h3>
            <p className="profile__info__extra">
              This vehicle is a semi-autonomous airplane pushback vehicle. This
              only a watcher is required for airplane taxis.
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=5"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>Water Alarm Project</h3>
            <p className="profile__info__extra">
              The water level alarm circuit is a simple mechanism to detect and
              indicate the level of water in the overhead tank and also in the
              other containers
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=6"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>SuperPay</h3>
            <p className="profile__info__extra">
              SuperPay is an end-to-end platform for real-time digital finance
              making online payments with Cryptocurrencies mainstream enabling
              trust-less recurring cryptocurrency payments
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        <div className="profile">
          <div className="profile__image">
            <img
  src="https://loremflickr.com/300/200/computer,technology?lock=7"
  alt="Project"
  onError={(e) => {
    e.target.src = "https://via.placeholder.com/300x200?text=Project";
  }}
/>
            <i className="fas fa-medal"></i>
          </div>

          <div className="profile__info">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "grey",
              }}
            >
              <p style={{ flex: 1 }}>LDRP-ITR</p>
              <p style={{ marginLeft: "20px" }}>January, 23 2023</p>
            </div>
            <h3>SuperPay</h3>
            <p className="profile__info__extra">
              SuperPay is an end-to-end platform for real-time digital finance
              making online payments with Cryptocurrencies mainstream enabling
              trust-less recurring cryptocurrency payments
            </p>
          </div>

          <div className="metrics">
            <div>
              <i className="fa-solid fa-eye"></i>
              <p>1,237 views</p>
            </div>

            <div>
              <i className="fa-solid fa-thumbs-up"></i>
              <p>451 likes</p>
            </div>
          </div>

          <div className="profile__cta">
            <div className="profile__stats__info temp">{stars}</div>
            <a className="button" href="#">
              View Project
            </a>
          </div>
        </div>
        
        <div className="pagination">
        <button style={{
  marginLeft: "-3rem",
  height: "5rem",
  width: "5rem",
  borderRadius: "50%", // Make it circular
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: "none", // Remove default button border
  backgroundColor: "orange", // Set the background color

  // Add styles for the arrow
  color: "#fff", // Set arrow color
  fontSize: "4rem", // Adjust the size of the arrow
  cursor: "pointer", // Add a pointer cursor on hover
}}>
  {/* Circular Arrow SVG */}
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 16 16 12 12 8" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
</button>

      
        </div>

        {/* <!-- Repeat the profile section end --> */}
      </section>
    </>
  );
};

export default HomeProject;
