export default function AdPreview({ image, text }) {
    return (
      <div className="flex justify-center animate-fadeIn">
        <div className="relative bg-black rounded-[2.5rem] w-[360px] h-[720px] shadow-2xl border border-gray-800 overflow-hidden">
  
          {/* iPhone Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-3xl z-50"></div>
  
          {/* TikTok Top Bar */}
          <div className="absolute top-6 left-4 z-40 flex items-center gap-3">
            {/* Gradient Avatar */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-blue-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-white text-xs font-bold">
                T
              </div>
            </div>
  
            <div>
              <p className="text-white font-semibold text-sm">@tiktok_ads_demo</p>
              <p className="text-gray-300 text-xs">Sponsored</p>
            </div>
          </div>
  
          {/* Main Image */}
          <div className="absolute inset-0">
            {image ? (
              <img
                src={image}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-600 text-sm">
                Upload an image to preview
              </div>
            )}
          </div>
  
          {/* Caption Overlay */}
          {text && (
            <div className="absolute bottom-20 left-4 right-20 z-40">
              <div className="bg-gradient-to-t from-black/80 to-black/0 p-3 rounded-lg text-white text-sm leading-snug">
                {text}
              </div>
            </div>
          )}
  
          {/* CTA Button */}
          <div className="absolute bottom-6 left-4 z-40">
            <button className="bg-white text-black text-sm font-semibold px-4 py-2 rounded-full shadow-md hover:bg-gray-200 transition">
              Learn More
            </button>
          </div>
  
          {/* Right-side Engagement Icons */}
          <div className="absolute bottom-24 right-4 z-40 flex flex-col items-center gap-6 text-white">
            <div className="flex flex-col items-center">
              <div className="text-3xl">❤️</div>
              <p className="text-xs mt-1">12.4K</p>
            </div>
  
            <div className="flex flex-col items-center">
              <div className="text-3xl">💬</div>
              <p className="text-xs mt-1">321</p>
            </div>
  
            <div className="flex flex-col items-center">
              <div className="text-3xl">↗️</div>
              <p className="text-xs mt-1">89</p>
            </div>
          </div>
  
          {/* Bottom Gradient Fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-20"></div>
        </div>
      </div>
    );
  }
  
  