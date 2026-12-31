export const metadata = {
    title:"Get me A chai - About Page"
}
export default function AboutPage() {
   
    return (
      <div className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold">
              About <span className="text-yellow-400">Get Me A Chai</span>
            </h1>
  
            <p className="mt-6 text-gray-400 text-lg max-w-3xl mx-auto">
              Get Me A Chai is a simple platform where creators, developers,
              artists, writers, and educators can receive support from their
              community through small contributions. Every cup of chai helps keep
              creativity alive.
            </p>
          </div>
        </section>
  
        {/* Mission */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission ☕</h2>
  
              <p className="text-gray-400 leading-8">
                We believe every creator deserves appreciation. Whether you're
                building open-source projects, creating videos, writing blogs, or
                sharing knowledge, your supporters can thank you with a simple
                chai.
              </p>
            </div>
  
            <div className="bg-zinc-900 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 text-yellow-400">
                Why Choose Us?
              </h3>
  
              <ul className="space-y-4 text-gray-300">
                <li>☕ Fast and secure payments</li>
                <li>💛 Easy support from your audience</li>
                <li>🚀 Creator-friendly experience</li>
                <li>🔒 Safe and reliable platform</li>
                <li>🌍 Accessible from anywhere</li>
              </ul>
            </div>
          </div>
        </section>
  
        {/* Features */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            What You Can Do
          </h2>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-zinc-900 rounded-xl p-6 hover:scale-105 transition">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3">
                Support Creators
              </h3>
              <p className="text-gray-400">
                Appreciate your favorite creators by sending them a virtual chai.
              </p>
            </div>
  
            <div className="bg-zinc-900 rounded-xl p-6 hover:scale-105 transition">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-3">
                Secure Payments
              </h3>
              <p className="text-gray-400">
                Fast and secure payment experience powered by Razorpay.
              </p>
            </div>
  
            <div className="bg-zinc-900 rounded-xl p-6 hover:scale-105 transition">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-3">
                Grow Together
              </h3>
              <p className="text-gray-400">
                Build a stronger connection with your supporters and community.
              </p>
            </div>
          </div>
        </section>
  
        {/* CTA */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Every Chai Makes a Difference ☕
            </h2>
  
            <p className="text-black mt-4 text-lg">
              Join thousands of creators and let your supporters fuel your next
              idea, project, or masterpiece.
            </p>
  
            <button className="mt-8 bg-black text-white px-8 py-3 rounded-full hover:bg-zinc-800 transition">
              Support a Creator
            </button>
          </div>
        </section>
      </div>
    );
  }