import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight, FaPlay, FaInfoCircle } from "react-icons/fa";

const movies = [
  {
    title: "Demon Slayer: Kimestu no Yaiba - Infinity Castle Arc",
    description: "The epic final battle against Muzan and his Upper Moons in a deadly, shape-shifting fortress.",
    fullStory: "Tanjiro and his companions finally confront Muzan Kibutsuji in his ever-changing Infinity Castle. With the fate of humanity at stake, the Demon Slayer Corps must use all their skills and techniques in this climactic battle that will determine the future of their world.",
    image: "demonslayer.jpg",
    genre: ["Action", "Fantasy", "Supernatural"],
    rating: "9.5/10",
    duration: "2h 15m"
  },
  {
    title: "True Beauty",
    description: "A high school girl who masters makeup to hide her insecurities, navigating love, friendship, and self-acceptance.",
    fullStory: "Lim Jugyeong is a high school student who becomes a makeup expert to hide her bare face from classmates. She navigates the complexities of teenage life, romance, and self-esteem while keeping her true appearance a secret from everyone except one special person.",
    image: "truebeauty.jpg",
    genre: ["Romance", "Comedy", "Drama"],
    rating: "8.7/10",
    duration: "45m episodes"
  },
  {
    title: "Spider-Man: No Way Home",
    description: "The multiverse is broken. Three generations of Spider-Men unite.",
    fullStory: "After Peter Parker's identity is revealed to the world, he seeks help from Doctor Strange to make people forget. When the spell goes wrong, it breaks open the multiverse, bringing in villains from other realities and forcing Peter to confront what it truly means to be Spider-Man.",
    image: "spiderman.jpg",
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: "8.9/10",
    duration: "2h 28m"
  },
  {
    title: "Battle Through the Heavens S5",
    description: "Xiao Yan's epic journey for power and revenge with intense battles, new enemies, and stunning cultivation breakthroughs.",
    fullStory: "Xiao Yan continues his quest to become the strongest cultivator and restore his family's honor. Along his journey, he faces powerful new enemies, forms unexpected alliances, and discovers ancient secrets that will test his resolve and strength to their limits.",
    image: "btths5.jpg",
    genre: ["Action", "Fantasy", "Cultivation"],
    rating: "8.8/10",
    duration: "20m episodes"
  },
  {
    title: "Wednesdays Season 2",
    description: "Supernatural adventures at Nevermore Academy, delving deeper into her psychic powers and mysterious family secrets.",
    fullStory: "Wednesday Addams returns to Nevermore Academy where she continues to hone her psychic abilities while investigating new supernatural mysteries. As she digs deeper into the academy's secrets, she uncovers connections to her own family's mysterious past.",
    image: "wednesdays2.jpg",
    genre: ["Comedy", "Supernatural", "Mystery"],
    rating: "8.6/10",
    duration: "45m episodes"
  },
];

const BannerCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = () => {
    setCurrent((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };

  // Auto-play every 5s only when not hovered
  useEffect(() => {
    if (isHovered) return;
    
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <div className="relative w-full mx-auto my-8 px-4 md:px-8" 
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}>
      
      {/* Carousel Container */}
      <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] overflow-hidden rounded-xl shadow-2xl">
        {movies.map((movie, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Responsive Image */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>

            {/* Gradient Overlay - Only show when not hovered */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
              isHovered && index === current ? "opacity-0" : "opacity-100"
            }`} />

            {/* Main Content - Only show when not hovered */}
            <div className={`absolute inset-0 flex flex-col justify-center items-center text-center px-4 sm:items-start sm:text-left sm:px-8 md:px-12 lg:px-16 text-white transition-opacity duration-300 ${
              isHovered && index === current ? "opacity-0" : "opacity-100"
            }`}>
              <div className="max-w-2xl">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold drop-shadow-lg mb-2">
                  {movie.title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg opacity-90 drop-shadow-lg mb-4">
                  {movie.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                </div>
              </div>
            </div>

            {/* Detailed Story Overlay on Hover - Split layout */}
            <div className={`absolute inset-0 bg-black/90 transition-opacity duration-500 flex ${
              isHovered && index === current ? "opacity-100" : "opacity-0"
            }`}>
              {/* Left Side - Full Image */}
              <div className="w-1/2 h-full">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Right Side - Story Details */}
              <div className="w-1/2 h-full p-4 md:p-6 lg:p-8 overflow-y-auto">
                <div className="text-white">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 text-red-400">{movie.title}</h2>
                  <p className="text-sm sm:text-base mb-4 opacity-90">{movie.fullStory}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="font-semibold text-gray-400">Genre:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {movie.genre.map((g, i) => (
                          <span key={i} className="bg-gray-700 px-2 py-1 rounded text-xs">{g}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-400">Rating:</span>
                      <p className="text-yellow-400">{movie.rating}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-400">Duration:</span>
                      <p>{movie.duration}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button className="flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold text-sm transition-all">
                      <FaPlay className="mr-2" /> Watch Trailer
                    </button>
                    <button className="flex items-center justify-center px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-semibold text-sm transition-all">
                      <FaInfoCircle className="mr-2" /> Add to List
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 sm:p-3 rounded-full text-white z-10 transition-all"
          aria-label="Previous slide"
        >
          <FaArrowLeft className="text-sm sm:text-base" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 sm:p-3 rounded-full text-white z-10 transition-all"
          aria-label="Next slide"
        >
          <FaArrowRight className="text-sm sm:text-base" />
        </button>

        {/* Indicator Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {movies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                current === idx ? "bg-white scale-125" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BannerCarousel;