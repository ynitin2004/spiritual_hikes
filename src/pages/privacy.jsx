import React from "react";

const PrivacyPolicy = () => {
  return (
    <>
      <header className="bg-black shadow-md p-14 flex items-center justify-between"></header>

      <div className="max-w-5xl mx-auto p-6 space-y-10 text-gray-700">
        <section id="privacy">
          <h2 className="text-3xl font-bold mb-4">Privacy Policy</h2>
          <p>
            Individually and collectively, the terms "We," "Us," "Our," and
            "Company" refer to Spiritual Hikes...
          </p>
          <p>
            This privacy statement is a legally binding contract between you and
            Spiritual Hikes...
          </p>
          <p>
            A legally enforceable agreement between you and Spiritual Hikes...
          </p>
          <p>Please carefully read our privacy statement...</p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">User Information</h3>
          <p>
            Users must enter certain information during the registration
            process...
          </p>
          <p>All necessary data is service-dependent...</p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">Cookies</h3>
          <p>We may use "cookies" or other similar electronic instruments...</p>
          <p>If you click on any of our advertisers' advertising...</p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">
            Information Sharing & Security
          </h3>
          <p>We take the necessary security precautions...</p>
          <p>We cannot guarantee that the information you provide...</p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">External Links</h3>
          <p>
            Only our own website's privacy practices are disclosed under our
            policy...
          </p>
        </section>

        <section id="contact" className="space-y-2">
          <h2 className="text-3xl font-bold">Contact Us</h2>
          <p>
            Email:{" "}
            <a
              href="mailto:connect@BookOfTrips.in"
              className="text-blue-600 underline"
            >
              connect@BookOfTrips.in
            </a>
          </p>
          <p>Phone: +91 7015415229, +91 8287367709, +91 7011853097</p>
          <p>
            Website:{" "}
            <a
              href="https://www.bookoftrips.in"
              className="text-blue-600 underline"
            >
              www.bookoftrips.in
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-3xl font-bold">Address</h2>
          <p>BookOfTrips</p>
          <p>38/1 Double Storey, Tilak Nagar, New Delhi 110018</p>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicy;
