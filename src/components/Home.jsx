import React from 'react';
import { User, MessageCircle} from 'lucide-react';
import { Link } from 'react-router-dom';



function Home() {
  return (
    // <div>
    //   <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
    //     {/* Animated Background Elements */}
    //     <div className="absolute inset-0">
    //       <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
    //       <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
    //       <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
    //     </div>

    //     {/* Floating Particles */}
    //     <div className="absolute inset-0 overflow-hidden">
    //       {[...Array(50)].map((_, i) => (
    //         <div
    //           key={i}
    //           className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
    //           style={{
    //             left: `${Math.random() * 100}%`,
    //             top: `${Math.random() * 100}%`,
    //             animationDelay: `${Math.random() * 3}s`,
    //             animationDuration: `${2 + Math.random() * 3}s`
    //           }}
    //         ></div>
    //       ))}
    //     </div>
    //   </div>
    // </div>

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="max-w-4xl w-full">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-purple-500 to-blue-500 p-6 rounded-full">
                <MessageCircle className="w-16 h-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-6 animate-pulse">
              ChatFlow
            </h1>
            
            <p className="text-2xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Experience the future of communication with our next-generation real-time chat platform
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-white/60 mb-12">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Real-time Messaging</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span>Lightning Fast</span>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Login Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Welcome Back</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Access your conversations and connect with friends instantly
                  </p>
                  <Link to="/login">
                    <button
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-8 rounded-xl hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 group-hover:shadow-2xl"
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span> Sign In </span>  
                        <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Signup Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Join ChatFlow</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Start your journey and discover amazing conversations
                  </p>
                  <Link to="/signup">
                  <button
                    className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white font-bold py-4 px-8 rounded-xl hover:from-green-600 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/25 group-hover:shadow-2xl"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span> Get Started </span>
                      <div className="w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </span>
                  </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10K+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1M+</div>
              <div className="text-gray-400">Messages Sent</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </div>

        

  );
}

export default Home;
