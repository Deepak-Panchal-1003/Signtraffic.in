import Image from "next/image";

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

export default function ArticlesSection() {
  return (
    <section className="mt-24 w-full bg-ink py-16">

      {/* Container (WIDER) */}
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

              {/* IMAGE (BIGGER HEIGHT) */}
              <div className="relative w-full h-[450px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* TEXT */}
              <div className="p-6">
                <h4 className="text-lg  text-ink">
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
  );
}