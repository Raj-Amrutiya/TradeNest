function Eductions() {
  return (
    <div className="container p-4">
      <div className="row p-4 align-items-center">

        <div className="col-6 p-4">
          <img
            src="media/index-education.svg"
            alt="education"
            style={{ width: "90%" }}
          />
        </div>

        <div className="col-6 py-4 ps-5 pe-0">
          <h1 className="mb-5 fs-3">
            Free and open market education
          </h1>

          <p className="mb-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a href=" " className="text-decoration-none">
            Varsity <i className="fa-solid fa-arrow-right-long ms-2"></i>
          </a>

          <div className="mt-5">
            <p className="mb-4">
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>

            <a href=" " className="text-decoration-none">
              Trading Q&A <i className="fa-solid fa-arrow-right-long ms-2"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Eductions;