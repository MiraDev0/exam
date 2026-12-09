import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  if (!course) return null;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              {course.category}
            </span>
            {course.isFeatured && (
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                ★ Mashhur
              </span>
            )}
          </div>

          <span className="text-xs font-medium text-slate-400">
            {course.level} • {course.duration}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-semibold text-slate-900 transition group-hover:text-indigo-600">
          {course.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {course.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-400">{course.lessonsCount} ta dars</p>
          {course.price === 0 ? (
            <p className="text-sm font-bold text-emerald-600">Bepul</p>
          ) : (
            <p className="text-sm font-bold text-slate-900">
              {course.price.toLocaleString()} so'm
            </p>
          )}
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="text-sm font-semibold text-indigo-600"
        >
          Batafsil →
        </Link>
      </div>
    </article>
  );
};

export default CourseCard;
