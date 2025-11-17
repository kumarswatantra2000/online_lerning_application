const EnrollSection = () => {
  return (
    <section className="bg-gray-50 py-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Left Content */}
          <div className="md:col-span-8 space-y-6">
            <div className="space-y-2">
              <strong className="text-xl md:text-2xl font-semibold text-gray-800">
                Get expert guidance—call or WhatsApp us today!!
              </strong>
              <p className="hidden md:block text-gray-600">
                A roadmap for readying key roles in your organization for
                business in the digital age.
              </p>
            </div>

            {/* Call & WhatsApp Buttons */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white shadow-lg rounded-2xl p-6 text-center border">
                <h1 className="text-lg font-bold text-gray-700">Call</h1>
                <a
                  href="tel:7070905090"
                  className="mt-3 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition"
                >
                  <div className="w-5 h-5" />
                  +91-7070905090
                </a>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6 text-center border">
                <h1 className="text-lg font-bold text-gray-700">WhatsApp</h1>
                <a
                  href="https://wa.me/918742993469"
                  className="mt-3 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition"
                >
                  <div className="w-5 h-5" />
                  +91-8742993469
                </a>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:col-span-4 hidden md:block">
            <img
              src="/static/corporate/If_You_Are_Enroll.png"
              alt="Enroll"
              className="w-[340px] h-[301px] object-contain mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnrollSection;
