import ProjectCard from './ProjectCard';

// The project cards. Phones: 1 column. Small tablets: 2. Tablets / small laptops: 3. Desktop (xl): 4, like the prototype.
// `images` maps a project's `id` to the imported photo file.
export default function ProjectsGrid({ projects, images, id, labelledBy, altSuffix }) {
  return (
    <section id={id} className="w-full scroll-mt-24 overflow-hidden pb-12 font-sans md:pb-14 xl:pb-[70px]" aria-labelledby={labelledBy}>
      <ul className="mx-auto mt-8 grid max-w-[1440px] list-none grid-cols-1 gap-x-7 gap-y-9 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3 xl:mt-[60px] xl:grid-cols-4 xl:gap-y-[84px] xl:px-1">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} image={images[p.id]} index={i} alt={`${p.title}: ${altSuffix}`} />
        ))}
      </ul>
    </section>
  );
}
