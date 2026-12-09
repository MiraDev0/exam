import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import Button from "../components/ui/Button";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEnrolled, setIsEnrolled] = useState(false);
  const course = courses.find((item) => item.id === id);

  useEffect(() => {
    if (course) {
      document.title = `${course.title} — CourseHub`;
    } else {
      document.title = "Kurs topilmadi — CourseHub";
    }

    return () => {
      document.title = "CourseHub — IT Kurslar Platformasi";
    };
  }, [course]);

  if (!course) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <h1 className="mt-4 text-2xl font-semibold text-slate-900">
          Kurs topilmadi
        </h1>
        <Link
          to="/courses"
          className="mt-4 inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
        >
          Kurslar ro'yxatiga qaytish
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <Button
        variant="outline"
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        ← Orqaga
      </Button>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-600">
            {course.category} • {course.level}
          </span>

          <span className="text-sm font-medium text-slate-500">
            {`Davomiyligi: ${course.duration} • ${course.lessonsCount} ta dars`}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          {course.title}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500">
          Mentor: <span className="text-slate-800">{course.instructor}</span>
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          {course.description}
        </p>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            O&apos;rgatiladigan texnologiyalar
          </h2>

          <div className="mt-3 flex flex-wrap gap-2">
            {course.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Kurs narxi
            </span>
            {course.price === 0 ? (
              <p className="mt-0.5 text-2xl font-bold text-emerald-600">
                Bepul
              </p>
            ) : (
              <p className="mt-0.5 text-2xl font-bold text-slate-900">
                {`${course.price.toLocaleString()} so'm`}
              </p>
            )}
          </div>
          <div>
            <Button onClick={() => setIsEnrolled(!isEnrolled)}>
              {isEnrolled ? "✓ Kursga yozildingiz" : "Kursga yozilish"}
            </Button>
          </div>
        </div>
        {isEnrolled && (
          <p className="mt-4 text-sm text-emerald-600">
            Tabriklaymiz! Siz ushbu kursga muvaffaqiyatli yozildingiz.
          </p>
        )}
      </div>
    </section>
  );
};

export default CourseDetail;
