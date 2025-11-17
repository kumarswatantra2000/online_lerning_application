// StudentCard.jsx
export default function StudentCard({ student }) {
  return (
    <div className="bg-blue-50 rounded-xl shadow-md p-4 text-center">
      {/* Profile Image */}
      <div className="flex justify-center">
        <img
          src={student.image}
          alt={student.name}
          className="w-32 h-32 object-cover rounded-full shadow"
        />
      </div>

      {/* Name */}
      <h3 className="mt-3 text-lg font-semibold">{student.name}</h3>

      {/* Details */}
      <div className="mt-2 text-left space-y-1 text-sm">
        <p>
          <span className="font-medium">Job Profile: </span>
          {student.job}
        </p>
        <p>
          <span className="font-medium">Package: </span>
          {student.package || "N/A"}
        </p>
        <p>
          <span className="font-medium">Company: </span>
          {student.company}
        </p>
      </div>
    </div>
  );
}
