import { Link } from "react-router";

function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center">
        <h1 className="text-3xl font-bold">Лабораторна робота 6</h1>
        <p className="max-w-xl text-base-content/70">
          Керуйте світлофором і переглядайте спільну статистику. Стан
          зберігається під час переходу між сторінками.
        </p>
        <div className="card-actions justify-center">
          <Link to="/traffic-light" className="btn btn-primary">
            Відкрити світлофор
          </Link>
          <Link to="/stats" className="btn btn-outline">
            Переглянути статистику
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
