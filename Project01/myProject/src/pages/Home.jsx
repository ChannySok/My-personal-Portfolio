import { useState } from "react";
import Banner from "../components/Banner";
import AllMoviesPage from "../components/AllMoviePage";

const Home = () => {
  const movies = [
    {
      title: "28 Years Later (2024)",
      img: "28yearslaters.jpg",
    },
    {
      title: "Alien: Earth (2025)",
      img: "alainEarth.jpg",
    },
    {
      title: "Superman (2025)",
      img: "superman25.jpg",
    },
    {
      title: "Creation of the Gods II: Demon Force",
      img: "creationofthegod.jpg",
      promote: true,
    },
    {
      title: "Ne Zha 2",
      img: "nezha2.jpg",
      promote: true,
    },
    {
      title: "Wednesday Season 1",
      img: "wednesday.jpg",
    },
    {
      title: "Jurassic Park II (2025)",
      img: "jurassic2.jpg",
    },
    // Additional movies for demonstration
    {
      title: "The Dark Knight Returns",
      img: "darkknight.jpg",
    },
    {
      title: "Inception 2",
      img: "inception2.jpg",
      promote: true,
    },
    {
      title: "Avatar: The Way of Water",
      img: "avatar2.jpg",
    },
    {
      title: "Black Panther: Wakanda Forever",
      img: "blackpanther2.jpg",
    },
    {
      title: "Avengers: Secret Wars",
      img: "avengers5.jpg",
    },
    {
      title: "Star Wars: The New Jedi",
      img: "starwars.jpg",
    },
  ];

  // State to control which page is shown
  const [showAllMovies, setShowAllMovies] = useState(false);

  // Function to handle "View more" click
  const handleViewMore = () => {
    setShowAllMovies(true);
  };

  // Function to handle going back to home
  const handleBackToHome = () => {
    setShowAllMovies(false);
  };

  // Render the full movies page
  if (showAllMovies) {
    return <AllMoviesPage movies={movies} onBack={handleBackToHome} />;
  }

  // Render the home page
  return (
    <div>
      <Banner />

      <div className="bg-black text-white min-h-screen p-6">
        {/* Header Info */}
        <div className="bg-gray-900 text-center text-xl p-3 rounded-md mb-6">
          Welcome to <span className="text-lime-500 font-extrabold">Piphokun TV</span>- Your Ultimate Movie Destination! Discover the
          latest releases, timeless classics, and exclusive content all in one...
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-3 mb-6">
          <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-semibold">
            Top Movie Popular
          </button>
          <button className="bg-gray-700 hover:bg-red-400 px-4 py-2 rounded-md cursor-pointer">
            Featured
          </button>
          <button className="bg-gray-700 hover:bg-red-400 px-4 py-2 rounded-md cursor-pointer">
            Most Viewed
          </button>
          <button className="bg-gray-700 hover:bg-red-400 ease-in-out px-4 py-2 rounded-md cursor-pointer">
            Most Favorite
          </button>
          <span 
            className="ml-auto text-sm text-white hover:bg-gray-500 bg-red-500 p-2 rounded cursor-pointer hover:underline"
            onClick={handleViewMore}
            target="_blank"
          >
            View more »
          </span>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {movies.slice(0, 7).map((movie, index) => (
            <div
              key={index}
              className="relative rounded-lg overflow-hidden group cursor-pointer"
            >
              <img
                src={movie.img}
                alt={movie.title}
                className="w-full h-100 object-cover rounded-lg transform group-hover:scale-105 transition duration-300 gap-5"
              />
              {movie.promote && (
                <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                  promote
                </span>
              )}
              <p className="mt-2 text-xl line-clamp-2">{movie.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;