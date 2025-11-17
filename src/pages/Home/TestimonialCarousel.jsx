import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Kumar Saurav Saksena",
    image:
      "https://admin.ducatindia.com/testimonial/1717501801440Sauravsaxena.png",
    rating: 5,
    text: "This MERN Full Stack course has been nothing short of exceptional. The instructors were knowledgeable and passionate, making complex concepts easy to grasp. I am now full",
  },
  {
    name: "Harsh Arora",
    image: "https://admin.ducatindia.com/testimonial/1717502675163Harsh.jpg",
    rating: 5,
    text: "Taking the Automation course was one of my best decisions. The curriculum was up-to-date with the latest industry trends, and the projects helped me to implement real-wor",
  },
  {
    name: "Ayush",
    image:
      "https://admin.ducatindia.com/testimonial/1717503090467AyushWebDesigning.jpg",
    rating: 5,
    text: "Joining the Web Designing course was pivotal for my career as a designer. The course was well-structured, providing insights into both design aesthetics and technical fun",
  },
  {
    name: "Vishal Chauhan",
    image:
      "https://admin.ducatindia.com/testimonial/1717503831750Vishaljava.jpg",
    rating: 5,
    text: "Taking the Java course here was enlightening. The curriculum was detailed, and the instructors were very supportive. It's helped me improve not just technically, but also",
  },
  {
    name: "Somnath Prasad",
    image:
      "https://admin.ducatindia.com/testimonial/1717504146804SomnathAutoCAD.jpg",
    rating: 5,
    text: "As an aspiring architect, the AutoCAD course was perfect for me. The projects were challenging and reflective of real-world scenarios, which greatly enhanced my technical",
  },
  {
    name: "Sujeet Kumar Yadav",
    image:
      "https://admin.ducatindia.com/testimonial/1717504295675SujeetAutoCAD.jpg",
    rating: 5,
    text: "The practical applications taught in the AutoCAD course were top-notch. I now feel more confident in my design capabilities, and my understanding of spatial planning has",
  },
  {
    name: "Rahul Sain",
    image:
      "https://admin.ducatindia.com/testimonial/1717504440289RahulAutoCAD.jpg",
    rating: 5,
    text: "This AutoCAD course was incredibly beneficial. It offered a blend of theoretical knowledge and practical exercises that honed my skills significantly, making me well-prep",
  },
  {
    name: "AbhiShek Singh",
    image: "https://admin.ducatindia.com/testimonial/1717501451937abhishek.jpg",
    rating: 5,
    text: "DUCAT Noida is one of the best institute for Oracle DBA. All trainers are very polite & cooperative. Specially Mr. Anjeet sir, he is the one who always guided me. He is v",
  },
  {
    name: "Jitendra Kumar",
    image: "https://admin.ducatindia.com/testimonial/1677906061532Jitendra.jpg",
    rating: 5,
    text: "I am Jitendra & taking coaching in .Net. Ducat is best coaching institute for .Net Technology & Aslam sir is also very good trainer for .Net.",
  },
  {
    name: "Aaquib",
    image: "https://admin.ducatindia.com/testimonial/1717499086508Aaquib.jpg",
    rating: 5,
    text: "Ducat is one of the best institute for learning any technology in  NCR region . Here all the facilities are well experienced and have proper knowledge about the particul",
  },
  {
    name: "Anubhav Dwivedi",
    image: "https://admin.ducatindia.com/testimonial/1717500382558anubhav.jpg",
    rating: 5,
    text: "I am student of ducat, my opinion ducat is best institute in delhi ncr for python.",
  },
  {
    name: "RN Chaurasiya",
    image: "https://admin.ducatindia.com/testimonial/1717500709640RN.jpg",
    rating: 5,
    text: "Thanks, Ducat institute is very helpful. they guided me to choose the right way to get placed in a good company. I had done PHP Course from ducat and today I am working a",
  },
  {
    name: "Vivek",
    image: "https://admin.ducatindia.com/testimonial/1717501216612vivek.jpg",
    rating: 5,
    text: "I am working in HCL TECHNOLOGIES, Noida and I am taking training of Red hat Linux  for system admin and certified engineer too from Ducat, Noida. The best institute for O",
  },
  {
    name: "Divya Singh",
    image: "https://admin.ducatindia.com/testimonial/1717501661092divya.jpg",
    rating: 5,
    text: "The Automation Testing course was incredibly detailed and taught in a way that was both engaging and effective. I learned not only the basics but also advanced techniques",
  },
  {
    name: "Gopal Krishna Vasudevan",
    image: "https://admin.ducatindia.com/testimonial/1717502008049Krishna.png",
    rating: 5,
    text: "The depth of knowledge I gained from the MERN Full Stack course is invaluable. The course structure was perfect for understanding the nuances of full-stack development. I",
  },
  {
    name: "Sneha Gupta",
    image: "https://admin.ducatindia.com/testimonial/1717502532566Sneha.png",
    rating: 5,
    text: "The training for the Software Testing course has been very practical and comprehensive. The instructors were able to simplify complex concepts and provide hands-on experi",
  },
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const getStarRating = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <i
          key={i}
          className={`fa fa-star ${
            i < rating ? "text-yellow-500" : "text-gray-300"
          }`}
        ></i>
      );
    }
    return stars;
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Testimonials
        </h2>
        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4"
              >
                <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center h-full">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-24 h-24 rounded-full border-4 border-yellow-500 mb-4 object-cover mx-auto"
                    />
                    <img
                      src="/static/images/quote.png"
                      alt="Quote Icon"
                      className="absolute bottom-0 right-0 w-8 h-8 transform translate-x-1/4 translate-y-1/4"
                    />
                  </div>
                  <h5 className="text-xl font-semibold text-gray-800 mb-2">
                    {testimonial.name}
                  </h5>
                  <div className="flex text-yellow-500 space-x-1 mb-4">
                    {getStarRating(testimonial.rating)}
                  </div>
                  <p className="text-gray-600 flex-grow mb-4">
                    {testimonial.text}
                  </p>
                  <a
                    href="#"
                    className="text-blue-600 hover:underline font-semibold"
                  >
                    Read more
                  </a>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handlePrev}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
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
            className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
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

export default TestimonialCarousel;
