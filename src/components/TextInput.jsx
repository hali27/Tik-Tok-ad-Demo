export default function TextInput({ text, setText }) {
    return (
      <div className="border border-gray-800 rounded-xl p-6 bg-gray-900 shadow-sm animate-fadeIn">
        <label className="block text-sm mb-3 text-gray-300 font-medium">
          Ad Caption
        </label>
  
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your ad caption..."
          rows={4}
          className="
            w-full 
            bg-gray-800 
            p-4 
            rounded-lg 
            text-sm 
            text-gray-200 
            border border-gray-700 
            focus:outline-none 
            focus:ring-2 
            focus:ring-pink-500/50 
            focus:border-pink-500 
            transition-all 
            duration-200
          "
        />
      </div>
    );
  }
  