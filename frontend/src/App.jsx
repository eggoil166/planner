import React from "react";

function App() {
  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/login"; 
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-400 flex items-center justify-center">
      <div className="bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-lg text-center max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">UMD Course Planner</h1>
        <p className="mb-6 text-gray-600">Plan your path to graduation.</p>
        <div className="flex flex-col gap-4">
          <button
            onClick={() => alert("Continuing as guest…")}
            className="px-6 py-3 bg-gray-700 text-white rounded-xl shadow hover:bg-gray-800 transition"
          >
            Continue as Guest
          </button>
          <button
            onClick={handleLogin}
            className="px-6 py-3 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
          >
            Login with UMD
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
