const Home: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16">
      {/* pehli image */}
      <img
        src="img.jpg"
        alt="Nature 1"
        className="w-80 h-48 object-cover rounded-xl shadow-md mb-6"
      />

      {/* dusri image */}
      <img
        src="img.jpg"
        alt="Nature 2"
        className="w-80 h-48 object-cover rounded-xl shadow-md"
      />

      <h1 className="text-4xl font-bold mt-8">Welcome</h1>
      <p className="mt-4 text-lg text-gray-600">Do images ek hi page par.</p>
    </section>
  )
}

export default Home
