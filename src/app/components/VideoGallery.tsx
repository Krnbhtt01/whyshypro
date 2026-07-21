export const VideoGallery = () => {
  const videos = [
    { src: "/video1.mp4", tag: "CAMPAIGN", title: "Brand Promotion" },
    { src: "/video2.mp4", tag: "PROMOTION", title: "Song Launch" },
    { src: "/video3.mp4", tag: "CREATIVE", title: "Social Media Ads" },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="w-full px-10 md:px-16 lg:px-24">

        {/* Section Heading */}
        <div className="text-center mb-20">
          
          {/* Small Label */}
          <h2 className="text-sm uppercase tracking-[0.2em] text-pink-500 mb-4 font-semibold">
            VIDEO
          </h2>

          {/* Main Heading */}
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Video Campaigns
          </h3>

          {/* Description */}
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Engaging video strategies that deliver real impact.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {videos.map((video, index) => (
            <div
              key={index}
              className="relative group rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
            >
              {/* Video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              >
                <source src={video.src} type="video/mp4" />
              </video>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-500"></div>

              {/* Text */}
              <div className="absolute bottom-6 left-6 text-white transition-all duration-500 group-hover:bottom-12">
                <p className="text-xs uppercase tracking-widest opacity-80 mb-2">
                  {video.tag}
                </p>
                <h3 className="text-xl font-semibold transition-all duration-500 group-hover:text-2xl">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};