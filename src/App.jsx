import React from 'react'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header
        className="h-64 flex  items-center justify-center bg-[length:100%_100%] bg-no-repeat "
        style={{
          backgroundImage:
            `url("data:image/jpeg;base64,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")`
        }}
      >
        <h1 className="text-[50px] mr-[200px] font-bold px-4 py-2 rounded-xl">
          Let's fight 
          <br/>
          Cancer together
        </h1>
      </header>

      <div className="max-w-2xl mx-auto p-6">
        <p className="text-lg text-center mb-6">
          Cancer awareness saves lives. Early detection, proper knowledge, and
          strong support can bring hope and healing.
        </p>

        <h2 className="text-2xl font-semibold text-center mb-4">Contact Us</h2>

        <form className="bg-white shadow-md rounded-2xl p-6 space-y-4">
          <div>
            <label className="block font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message"
              className="w-full p-2 border rounded-lg"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App