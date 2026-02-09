export default function SpecsPanel() {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-sm animate-fadeIn">
        <h2 className="text-xl font-semibold mb-4 text-white">
          Recommended Creative Specs
        </h2>
  
        <ul className="space-y-4 text-gray-300 text-sm">
          <li className="flex items-start gap-3">
            <span className="text-pink-500 text-lg">📐</span>
            <span>Aspect Ratio: <strong>9:16</strong></span>
          </li>
  
          <li className="flex items-start gap-3">
            <span className="text-blue-400 text-lg">🖼️</span>
            <span>Resolution: <strong>1080 × 1920</strong> or higher</span>
          </li>
  
          <li className="flex items-start gap-3">
            <span className="text-green-400 text-lg">🎯</span>
            <span>Safe Zone: Keep text within the center 80%</span>
          </li>
  
          <li className="flex items-start gap-3">
            <span className="text-yellow-400 text-lg">✏️</span>
            <span>Caption Limit: <strong>150 characters</strong></span>
          </li>
  
          <li className="flex items-start gap-3">
            <span className="text-purple-400 text-lg">⚠️</span>
            <span>Avoid placing text near edges</span>
          </li>
  
          <li className="flex items-start gap-3">
            <span className="text-red-400 text-lg">✨</span>
            <span>Use high‑contrast visuals for best performance</span>
          </li>
        </ul>
      </div>
    );
  }
  