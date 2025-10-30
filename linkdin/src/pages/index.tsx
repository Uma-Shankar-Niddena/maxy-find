// apps/linkedin/pages/feed.tsx
import { FaThumbsUp, FaCommentDots, FaShare, FaUserCircle } from "react-icons/fa";

const FeedPage = () => {
  const posts = [
    {
      id: 1,
      name: "Harshita Reddy",
      role: "UI/UX Designer at Google",
      avatar: "https://i.pravatar.cc/150?img=3",
      time: "2h ago",
      content:
        "Just wrapped up a new design sprint! 🚀 Collaboration is everything when innovation is the goal. #DesignThinking #ProductDesign",
      image: "https://images.unsplash.com/photo-1581091012184-7e0cdfbb6794?q=80&w=1200",
    },
    {
      id: 2,
      name: "Ravi Kumar",
      role: "Software Engineer at Microsoft",
      avatar: "https://i.pravatar.cc/150?img=5",
      time: "5h ago",
      content:
        "Learning Next.js inside an Nx workspace is a game changer for modular app development! 💻✨",
      image: "",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center">
      <div className="w-full max-w-5xl flex gap-6 mt-8 px-4">
        {/* Left Sidebar */}
        <aside className="hidden md:block w-1/4 bg-white rounded-2xl shadow-sm p-4 sticky top-4 h-fit">
          <div className="flex flex-col items-center text-center">
            <FaUserCircle className="text-6xl text-gray-400" />
            <h2 className="mt-3 font-semibold text-gray-800">Uma Shankar</h2>
            <p className="text-sm text-gray-500">Frontend Developer</p>
            <hr className="my-3" />
            <button className="w-full py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700">
              Edit Profile
            </button>
          </div>
        </aside>

        {/* Feed Section */}
        <main className="flex-1 space-y-6">
          {/* Create Post */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center gap-3">
              <FaUserCircle className="text-3xl text-gray-400" />
              <input
                type="text"
                placeholder="Start a post..."
                className="w-full border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex justify-around mt-3 text-gray-500 text-sm">
              <button className="hover:text-blue-600">Photo</button>
              <button className="hover:text-blue-600">Video</button>
              <button className="hover:text-blue-600">Event</button>
            </div>
          </div>

          {/* Posts */}
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-3">
                <img
                  src={post.avatar}
                  alt={post.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{post.name}</h3>
                  <p className="text-sm text-gray-500">{post.role}</p>
                  <p className="text-xs text-gray-400">{post.time}</p>
                </div>
              </div>

              <p className="mt-3 text-gray-700">{post.content}</p>

              {post.image && (
                <img
                  src={post.image}
                  alt="Post image"
                  className="mt-3 w-full rounded-xl object-cover max-h-80"
                />
              )}

              <div className="flex justify-around text-gray-500 mt-4 border-t border-gray-200 pt-2 text-sm">
                <button className="flex items-center gap-2 hover:text-blue-600">
                  <FaThumbsUp /> Like
                </button>
                <button className="flex items-center gap-2 hover:text-blue-600">
                  <FaCommentDots /> Comment
                </button>
                <button className="flex items-center gap-2 hover:text-blue-600">
                  <FaShare /> Share
                </button>
              </div>
            </div>
          ))}
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block w-1/4 bg-white rounded-2xl shadow-sm p-4 h-fit  top-4">
          <h3 className="font-semibold text-gray-800 mb-3">LinkedIn News</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>🚀 Tech hiring is rising in 2025</li>
            <li>💼 Startups to watch in India</li>
            <li>📈 Remote work productivity tips</li>
            <li>🤖 AI tools shaping the future</li>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default FeedPage;
