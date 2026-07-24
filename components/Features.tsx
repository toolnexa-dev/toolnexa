export default function Features() {
  const tools = [
    {
      title: "🤖 AI Tools",
      desc: "Chatbots, AI Writing, Image Generation and more.",
    },
    {
      title: "📄 PDF Tools",
      desc: "Merge, Split, Compress and Convert PDF files.",
    },
    {
      title: "🖼️ Image Tools",
      desc: "Resize, Compress, Convert and Edit Images.",
    },
    {
      title: "💻 Developer Tools",
      desc: "JSON Formatter, Base64, Color Picker and more.",
    },
    {
      title: "✍️ Text Tools",
      desc: "Word Counter, Case Converter and Text Utilities.",
    },
    {
      title: "⚙️ Utility Tools",
      desc: "QR Code, Password Generator and other utilities.",
    },
  ];

  return (
    <section className="bg-gray-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Explore Our Tools
        </h2>

        <p className="text-center text-gray-400 mb-12">
          Everything you need in one modern platform.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-cyan-400 transition"
            >
              <h3 className="text-2xl font-bold mb-3">{tool.title}</h3>
              <p className="text-gray-400">{tool.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}