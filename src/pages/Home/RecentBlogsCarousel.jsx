import React, { useState } from "react";

const RecentBlogsCarousel = () => {
  const blogPosts = [
    {
      title: "What is MERN Stack Developer?",
      url: "/blog/what-is-the-mern-stack-developer",
      imageUrl:
        "https://admin.ducatindia.com/blog/1741004135052create%20me%20a%20image%20for%20what%20is%20mern%20stack%20%20developer%20with%20background%20color%20of%20royal%20blue%20and%20white%20%20(1).jpg",
      description:
        "Master MongoDB, Express.js, React.js, and Node.js with live project-based training from industry experts. MERN Stack developers are in high demand—learn",
    },
    {
      title: "Data Analyst Interview Questions and Answers in 2025",
      url: "/blog/data-analyst-interview-questions-and-answers-in-2025",
      imageUrl:
        "https://admin.ducatindia.com/blog/1740200769713Untitled%20design.jpg",
      description:
        "Preparing for a data analyst interview? This comprehensive guide covers the top 25 data analyst interview questions and answers, including SQL queries",
    },
    {
      title: "The Future of Creativity: AI-Generated Art and Design",
      url: "/blog/the-future-of-creativity-ai-generated-art-and-design",
      imageUrl:
        "https://admin.ducatindia.com/blog/1740121276841The%20Future%20of%20Creativity%20AI%20Generated%20Art%20and%20Design.png",
      description:
        "Discover how AI-generated art is reshaping creativity and digital marketing. This blog explores AI’s role in art and design, its influence on traditiona",
    },
    {
      title:
        "Prompt Engineering 101: Writing Effective Prompts for Generative AI Tools",
      url: "/blog/prompt-engineering-101-writing-effective-prompts-for-generative-ai-tools",
      imageUrl:
        "https://admin.ducatindia.com/blog/1755324602334ChatGPT%20Image%20Aug%2013%2C%202025%2C%2006_06_58%20PM.png",
      description: "Master the art of writing prompts that deliver acc",
    },
    {
      title:
        "What is Generative Engine Optimization (GEO)? Best Tools, Services & Course to Optimize for ChatGPT & Gemini",
      url: "/blog/what-is-generative-engine-optimization-geo",
      imageUrl:
        "https://admin.ducatindia.com/blog/1754297515255ChatGPT%20Image%20Aug%204%2C%202025%2C%2002_12_24%20PM.png",
      description:
        "The world of search is changing fast. With the rise of AI tools like ChatGPT",
    },
    {
      title: "Hacking 101: Techniques, Tools, and How to Protect Yourself",
      url: "/blog/hacking-101-techniques-tools-and-how-to-protect-yourself",
      imageUrl:
        "https://admin.ducatindia.com/blog/1742908866038freepik__cyber-security__62281.jpeg",
      description:
        "This blog explores hacking, covering its definition, common techniques (like phishing, SQL injection, and DoS attacks), and t",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % blogPosts.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + blogPosts.length) % blogPosts.length
    );
  };

  return (
    <div className="relative bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-semibold text-gray-800 text-center mb-8">
          Recent Blogs
        </h2>
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {blogPosts.map((blog, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 p-4"
              >
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <a href={blog.url}>
                      <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="object-cover w-full h-full"
                      />
                    </a>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      <a
                        href={blog.url}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {blog.title}
                      </a>
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex-grow">
                      {blog.description} ...
                    </p>
                    <a
                      href={blog.url}
                      className="mt-auto text-blue-600 font-semibold hover:underline"
                    >
                      Read more &rarr;
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-200 transition-colors z-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-200 transition-colors z-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentBlogsCarousel;
