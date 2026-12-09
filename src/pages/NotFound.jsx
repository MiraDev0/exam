import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20 text-center">
      <h1 className="text-7xl font-bold tracking-tight text-indigo-600">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-slate-900">Sahifa topilmadi</h2>
      <p className="mt-2 text-sm text-slate-600">
        Siz qidirayotgan manzil mavjud emas.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
      >
        Bosh sahifaga qaytish
      </Link>
    </section>
  );
};

export default NotFound;
