import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Athena",
    description:
      "Athena is an AI-driven platform that automates and optimizes digital advertising while surfacing real-time, data-rich insights for smarter marketing decisions. It pairs a React.js frontend with a Django backend and deep Google API integration to deliver seamless, intelligent campaign management.",
    image: "/projects/g_ads.png",
    tags: ["React JS", "Google APIs", "Material UI"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Yaar - A Modern ReactJS E-Commerce Website",
    description:
      "Yaar is a responsive e-commerce platform built with ReactJS, offering a smooth and intuitive shopping experience across all devices. It features dynamic product displays, category-based navigation, and seamless cart integration for streamlined checkout.",
    image: "/projects/yaar.PNG",
    tags: ["React JS", "Material UI"],
    demoUrl: "https://yaar-kitchen-essentials.netlify.app/",
    githubUrl: "https://github.com/Gayathri17143/yarr-ecommerce-website/",
  },
  {
    id: 3,
    title: "Smart TV Offer Page - Exclusive Deals",
    description:
      "The Smart TV Offer Page is a fast-loading, HTML-based webpage that highlights exclusive deals on the latest Smart TVs. It features a clean, engaging layout showcasing key features, prices, and limited-time promotions.",
    image: "/projects/offers-page.PNG",
    tags: ["React JS", "Vite"],
    demoUrl: "https://vite-smart-tv-offers-page.netlify.app/",
    githubUrl: "https://github.com/Gayathri17143/SmartTV-Offer-Page-vite/",
  },
  {
    id: 4,
    title: "iPhone 13 Pro - Product Description Page",
    description:
      "The iPhone 13 Pro Description Page is a sleek HTML-based webpage showcasing the device's premium features and advanced technology. Its minimalistic design offers a clear, user-friendly presentation of specifications, performance, and visuals.",
    image: "/projects/iphone.PNG",
    tags: ["Html", "Css", "Bootstrap"],
    demoUrl: "https://iphone-13pro-description.netlify.app/",
    githubUrl: "https://github.com/Gayathri17143/apple-iphone-13pro/",
  },
];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary"> Projects </span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/gayathri17143/"
          >
         
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
