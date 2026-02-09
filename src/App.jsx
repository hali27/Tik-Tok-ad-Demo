import { useState } from "react";
import Header from "./components/Header";
import UploadBox from "./components/UploadBox";
import TextInput from "./components/TextInput";
import AdPreview from "./components/AdPreview";
import SpecsPanel from "./components/SpecsPanel";

export default function App() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Centered max-width container */}
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <Header />

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">

          {/* Left Column: Upload + Text */}
          <div className="space-y-6">
            <UploadBox setImage={setImage} />
            <TextInput text={text} setText={setText} />
          </div>

          {/* Right Column: TikTok Preview */}
          <div className="lg:col-span-2 flex justify-center">
            <AdPreview image={image} text={text} />
          </div>
        </div>

        {/* Specs Panel */}
        <div className="mt-14">
          <SpecsPanel />
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-xs mt-16 pb-6">
          Built by Heba Ali ✨
        </footer>
      </div>
    </div>
  );
}

