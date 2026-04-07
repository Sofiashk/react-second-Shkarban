const Card = ({ name, description, image }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100">
      <div className="rounded-lg p-20 flex flex-col items-center bg-white">
        <img src={image} alt={name} className="w-32 h-32 object-cover mb-2" />

        <h2 className="text-base font-bold text-black mb-1">{name}</h2>
        <p className="text-gray-700 text-sm text-center mb-2">{description}</p>

        <button
          onClick={() => alert(name)}
           className="px-4 py-2 rounded-full text-white bg-blue-500 text-sm"
        >
          Дізнатися більше
        </button>
      </div>
    </div>
  );
};

export default Card;