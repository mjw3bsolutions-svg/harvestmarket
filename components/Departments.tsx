import Image from "next/image";
import { departments } from "@/data/site-content";

export function Departments() {
  return (
    <section id="specialties" className="bg-cream py-16 md:py-24" aria-labelledby="specialties-heading">
      <div className="container-shell section-pad">
        <div className="max-w-2xl">
          <h2
            id="specialties-heading"
            className="font-display text-3xl font-semibold text-green md:text-4xl"
          >
            Our Specialties
          </h2>
        </div>

        <div className="mt-10 grid gap-6">
          {departments.map((dept, index) => (
            <article
              key={dept.id}
              id={dept.id}
              className={`card-lift grid overflow-hidden rounded-3xl border border-green/10 bg-white shadow-sm md:grid-cols-2 ${
                index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative min-h-64">
                <Image
                  src={dept.image}
                  alt={dept.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
                <p className="eyebrow text-gold">{dept.eyebrow}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-green md:text-3xl">
                  {dept.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {dept.description}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {dept.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm font-medium text-ink"
                    >
                      <span className="mt-1 text-gold" aria-hidden="true">
                        ●
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
