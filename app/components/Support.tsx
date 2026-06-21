import Image from "next/image";

export default function ServicesSection() {
  const services = [
    { title: "Content Development", image: "/cro1.jpg" },
    { title: "Graphic Design", image: "/cro2.jpg" },
    { title: "Installation Services", image: "/cro3.jpg" },
    { title: "Project Management", image: "/cro1.jpg" },
    { title: "Shipping & Storage", image: "/cro2.jpg" },
    { title: "Survey & Permitting", image: "/cro3.jpg" },
  ];

  const articles = [
    {
      title: "Then vs Now: How Things Have Changed",
      desc: "As we celebrate growth, we reflect on how the industry has evolved over time.",
      image: "/cro1.jpg",
    },
    {
      title: "How Small Businesses Make an Impact",
      desc: "Discover how entrepreneurs are shaping communities with creative branding.",
      image: "/cro2.jpg",
    },
    {
      title: "Local Success Stories That Inspire",
      desc: "Real stories of businesses transforming their visibility with signage.",
      image: "/cro3.jpg",
    },
  ];

  return (
    <div>

      
      {/* ================= SERVICES SECTION ================= */}
      <section className="py-20 bg-soft-cloud">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="group relative h-[380px] overflow-hidden rounded-2xl shadow-lg"
              >

                <div className="relative w-full h-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-xl  text-white mb-3">
                    {service.title}
                  </h3>
                  <div className="w-12 h-1 bg-ink rounded-full transition-all duration-300 group-hover:w-20" />
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= ARTICLES SECTION ================= */}
      <section className="mt-24 w-full bg-ink py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between md:items-center mb-12 gap-4">

            <h3 className="text-2xl md:text-3xl  text-white">
              Articles About Us
            </h3>

            <button className="bg-canvas text-[#cb2331] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition w-fit">
              See More Blogs
            </button>

          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {articles.map((item, index) => (
              <div
                key={index}
                className="bg-canvas rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition duration-300"
              >

                <div className="relative w-full h-[450px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h4 className="text-2xl  text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-mute text-lg">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}