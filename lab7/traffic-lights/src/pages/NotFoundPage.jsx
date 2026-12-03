import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center">
        <p className="badge badge-neutral">404</p>
        <h1 className="text-3xl font-bold">Сторінку не знайдено</h1>
        <p className="text-base-content/70">
          Перевірте адресу або поверніться на головну сторінку.
        </p>
        <Link to="/" className="btn btn-primary">
          На головну
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
