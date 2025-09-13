import React from "react";

const AllMoviePage = ({ movies, onBack }) => {
  return (
    <div className="bg-black text-white min-h-screen p-6">
      {/* Header with back button */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-md mr-4 flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          Back to Home
        </button>
        <h1 className="text-2xl font-bold">All Popular Movies</h1>
      </div>

      {/* Filter options */}
      <div className="bg-gray-900 p-4 rounded-md mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="font-semibold">Filter by:</span>
          <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
            <option>All Genres</option>
            <option>Action</option>
            <option>Comedy</option>
            <option>Drama</option>
            <option>Sci-Fi</option>
            <option>Horror</option>
          </select>
          <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
            <option>All Years</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
          </select>
          <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
            <option>Sort by Popularity</option>
            <option>Sort by Newest</option>
            <option>Sort by Rating</option>
          </select>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="relative rounded-lg overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-105"
          >
            <div className="relative">
              <img
                src={movie.img}
                alt={movie.title}
                className="w-full h-72 object-cover rounded-lg"
              />
              {movie.promote && (
                <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                  PROMOTED
                </span>
              )}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
                  View Details
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm font-medium line-clamp-2">
              {movie.title}
            </p>
            <div className="flex items-center mt-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs text-gray-400 ml-1">
                {(Math.random() * 2 + 3).toFixed(1)}/5
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <div className="flex items-center gap-2">
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
            &laquo; Prev
          </button>
          <button className="bg-red-600 text-white px-3 py-1 rounded-md">
            1
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
            2
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
            3
          </button>
          <span className="px-2">...</span>
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
            10
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
            Next &raquo;
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllMoviePage;


// import React from "react";

// const AllMoviePage = ({ movies, onBack }) => {
//   // Sample movie data with all required properties
//   const sampleMovies = [
//     {
//       title: "28 Years Later (2024)",
//       img: "28yearslaters.jpg",
//       promote: false,
//       rating: 4.2
//     },
//     {
//       title: "Alien: Earth (2025)",
//       img: "alainEarth.jpg",
//       promote: false,
//       rating: 4.5
//     },
//     {
//       title: "Superman (2025)",
//       img: "superman25.jpg",
//       promote: false,
//       rating: 4.8
//     },
//     {
//       title: "Creation of the Gods II: Demon Force",
//       img: "creationofthegod.jpg",
//       promote: true,
//       rating: 4.7
//     },
//     {
//       title: "Ne Zha 2",
//       img: "nezha2.jpg",
//       promote: true,
//       rating: 4.6
//     },
//     {
//       title: "Wednesday Season 1",
//       img: "wednesday.jpg",
//       promote: false,
//       rating: 4.3
//     },
//     {
//       title: "Jurassic Park II (2025)",
//       img: "jurassic2.jpg",
//       promote: false,
//       rating: 4.1
//     },
//     {
//       title: "The Dark Knight Returns",
//       img: "darkknight.jpg",
//       promote: true,
//       rating: 4.9
//     },
//     {
//       title: "Inception 2",
//       img: "inception2.jpg",
//       promote: true,
//       rating: 4.7
//     },
//     {
//       title: "Avatar: The Way of Water",
//       img: "avatar2.jpg",
//       promote: false,
//       rating: 4.4
//     },
//     {
//       title: "Black Panther: Wakanda Forever",
//       img: "blackpanther2.jpg",
//       promote: false,
//       rating: 4.5
//     },
//     {
//       title: "Avengers: Secret Wars",
//       img: "avengers5.jpg",
//       promote: true,
//       rating: 4.8
//     }
//   ];

//   // Use the passed movies array if available, otherwise use sample data
//   const displayMovies = movies && movies.length > 0 ? movies : sampleMovies;

//   return (
//     <div className="bg-black text-white min-h-screen p-6">
//       {/* Header with back button */}
//       <div className="flex items-center mb-6">
//         <button
//           onClick={onBack}
//           className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-md mr-4 flex items-center"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-5 w-5 mr-2"
//             viewBox="0 0 20 20"
//             fill="currentColor"
//           >
//             <path
//               fillRule="evenodd"
//               d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
//               clipRule="evenodd"
//             />
//           </svg>
//           Back to Home
//         </button>
//         <h1 className="text-2xl font-bold">All Movies</h1>
//       </div>

//       {/* Filter options */}
//       <div className="bg-gray-900 p-4 rounded-md mb-6">
//         <div className="flex flex-wrap gap-4 items-center">
//           <span className="font-semibold">Filter by:</span>
//           <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
//             <option>All Genres</option>
//             <option>Action</option>
//             <option>Comedy</option>
//             <option>Drama</option>
//             <option>Sci-Fi</option>
//             <option>Horror</option>
//           </select>
//           <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
//             <option>All Years</option>
//             <option>2024</option>
//             <option>2023</option>
//             <option>2022</option>
//           </select>
//           <select className="bg-gray-800 text-white px-3 py-2 rounded-md">
//             <option>Sort by Popularity</option>
//             <option>Sort by Newest</option>
//             <option>Sort by Rating</option>
//           </select>
//         </div>
//       </div>

//       {/* Movies Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
//         {displayMovies.map((movie, index) => (
//           <div
//             key={index}
//             className="relative rounded-lg overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-105"
//           >
//             <div className="relative">
//               <div className="w-full h-72 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
//                 <span className="text-white text-lg font-medium text-center px-2">
//                   {movie.title}
//                 </span>
//               </div>
//               {movie.promote && (
//                 <span className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
//                   PROMOTED
//                 </span>
//               )}
//               <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
//                 <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
//                   View Details
//                 </button>
//               </div>
//             </div>
//             <p className="mt-3 text-sm font-medium line-clamp-2">
//               {movie.title}
//             </p>
//             <div className="flex items-center mt-1">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-4 w-4 text-yellow-400"
//                 viewBox="0 0 20 20"
//                 fill="currentColor"
//               >
//                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//               </svg>
//               <span className="text-xs text-gray-400 ml-1">
//                 {movie.rating}/5
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-center mt-8">
//         <div className="flex items-center gap-2">
//           <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
//             &laquo; Prev
//           </button>
//           <button className="bg-red-600 text-white px-3 py-1 rounded-md">
//             1
//           </button>
//           <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
//             2
//           </button>
//           <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
//             3
//           </button>
//           <span className="px-2">...</span>
//           <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
//             10
//           </button>
//           <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1 rounded-md">
//             Next &raquo;
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AllMoviePage;