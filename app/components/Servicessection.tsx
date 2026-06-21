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

  return (
    <section className="py-20 bg-soft-cloud">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          
          <h2 className="mt-4 text-2xl md:text-3xl  text-ink border-2 border-ink rounded-2xl inline-block px-6">
            We Are Ready to Bring Your
            <span className="text-[#cb2331]"> Vision to Life</span>
          </h2>
          <p className="mt-6 max-w-4xl mx-auto text-lg text-mute leading-relaxed">
            SIGNTRAFFIC® offers more than just signs – we offer a breadth of
            services at scale. Our customers trust us to provide them with the
            most cutting-edge products and services available on the market.
            Our team is made up of designers, project managers, and innovators
            who can handle projects of all sizes and scopes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative h-[380px] overflow-hidden rounded-2xl shadow-lg"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl  text-white mb-3">
                  {service.title}
                </h3>
                <div className="w-12 h-1 bg-ink rounded-full transition-all duration-300 group-hover:w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
