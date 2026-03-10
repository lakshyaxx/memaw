import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AnimatedProjectsWall() {
  const projects = [
    // Row 1 - Top Left
    {
      type: "text",
      title: "The new standard in compliance",
      description: "Build better platforms for businesses.",
      bgColor: "linear-gradient(135deg, #FFE5D9 0%, #FFF5F0 100%)",
      size: "small",
      x: "5%",
      y: "5%",
      rotation: -3
    },
    {
      type: "gradient",
      gradient: "linear-gradient(135deg, #FF6B9D 0%, #C768FF 50%, #4ECDC4 100%)",
      size: "small-circle",
      x: "22%",
      y: "8%",
      rotation: 0
    },
    {
      type: "gradient",
      gradient: "linear-gradient(135deg, #667EEA 0%, #764BA2 100%)",
      size: "medium-rounded",
      x: "30%",
      y: "3%",
      rotation: 5
    },
    {
      type: "gradient",
      gradient: "linear-gradient(135deg, #FF9A8B 0%, #FF6A88 55%, #FF99AC 100%)",
      size: "small-circle",
      x: "47%",
      y: "7%",
      rotation: 0
    },
    
    // Row 2 - Middle Left
    {
      type: "text",
      title: "Algo",
      description: "Algo is a data visualization engine specializing in video automation",
      bgColor: "linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)",
      size: "medium",
      x: "2%",
      y: "35%",
      rotation: 2
    },
    {
      type: "image",
      image: "https://images.unsplash.com/photo-1772037441147-5301691c4b57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MjgzMzk1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      size: "large",
      x: "20%",
      y: "28%",
      rotation: -2
    },
    {
      type: "text",
      title: "Haptic",
      description: "We help ambitious teams turn bold visions into lasting impact.",
      bgColor: "linear-gradient(135deg, #FF4500 0%, #FF6347 100%)",
      textColor: "white",
      size: "large",
      x: "42%",
      y: "25%",
      rotation: 1
    },

    // Row 3 - Middle Center
    {
      type: "text",
      title: "Tax prep that never stops working for your small business",
      description: "Smart automation for freelancers",
      bgColor: "linear-gradient(135deg, #1A3A2C 0%, #2D5F4A 100%)",
      textColor: "white",
      size: "medium",
      x: "3%",
      y: "62%",
      rotation: -1
    },
    {
      type: "image",
      image: "https://images.unsplash.com/photo-1639493115941-a70fcef4f715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGdyYWRpZW50JTIwYWJzdHJhY3R8ZW58MXx8fHwxNzcyNzg0ODg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      size: "medium-rounded",
      x: "23%",
      y: "65%",
      rotation: 3
    },
    {
      type: "text",
      title: "datalands",
      bgColor: "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)",
      textColor: "white",
      size: "large-wide",
      x: "40%",
      y: "60%",
      rotation: -2
    },

    // Right Side
    {
      type: "image",
      image: "https://images.unsplash.com/photo-1560461396-ec0ef7bb29dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwcHJvZHVjdCUyMGRlc2lnbnxlbnwxfHx8fDE3NzI4NzE0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      size: "large",
      x: "65%",
      y: "5%",
      rotation: 2
    },
    {
      type: "text",
      title: "realistic voice AI platform",
      description: "Create voice interfaces that feel natural and performant",
      bgColor: "linear-gradient(135deg, #2C3E50 0%, #3A5068 100%)",
      textColor: "white",
      size: "medium",
      x: "67%",
      y: "38%",
      rotation: -1
    },
    {
      type: "text",
      title: "Creating memorable brand experiences",
      description: "not for attention but for impact.",
      bgColor: "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)",
      textColor: "white",
      size: "medium",
      x: "66%",
      y: "65%",
      rotation: 1
    },

    // Far Right
    {
      type: "gradient",
      gradient: "linear-gradient(135deg, #667EEA 0%, #764BA2 50%, #F093FB 100%)",
      size: "medium",
      x: "85%",
      y: "3%",
      rotation: -3
    },
    {
      type: "text",
      title: "NOVEL READING RETREATS",
      description: "PAGE BY PAGE, WE START AND FINISH READING AN ENTIRE NOVEL, TOGETHER.",
      bgColor: "linear-gradient(135deg, #00E5FF 0%, #0091EA 100%)",
      textColor: "black",
      size: "medium",
      x: "83%",
      y: "28%",
      rotation: 2
    },
    {
      type: "text",
      title: "PAGE BREAK ✷ IS A NEW WEEKEND READING RETREAT",
      bgColor: "linear-gradient(135deg, #D4FF00 0%, #BFFF00 100%)",
      textColor: "black",
      size: "medium",
      x: "84%",
      y: "53%",
      rotation: -1
    },
    {
      type: "image",
      image: "https://images.unsplash.com/photo-1666302707255-13651d539be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGFic3RyYWN0JTIwc2hhcGVzfGVufDF8fHx8MTc3Mjg4MTUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      size: "medium",
      x: "85%",
      y: "78%",
      rotation: 3
    },

    // Additional scattered items
    {
      type: "text",
      title: "Build with the best AI search engine.",
      bgColor: "linear-gradient(135deg, #2C3E50 0%, #34495E 100%)",
      textColor: "white",
      size: "medium",
      x: "10%",
      y: "88%",
      rotation: -2
    },
    {
      type: "gradient",
      gradient: "linear-gradient(135deg, #FF9A8B 0%, #FF6A88 50%, #FF99AC 100%)",
      size: "small-circle",
      x: "35%",
      y: "90%",
      rotation: 0
    },
    {
      type: "text",
      title: "A personal AI assistant",
      bgColor: "linear-gradient(135deg, #FFEAA7 0%, #FDCB6E 100%)",
      textColor: "black",
      size: "medium",
      x: "60%",
      y: "88%",
      rotation: 1
    }
  ];

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "small":
        return "w-40 h-32";
      case "small-circle":
        return "w-20 h-20 rounded-full";
      case "medium":
        return "w-48 h-56";
      case "medium-rounded":
        return "w-56 h-40 rounded-3xl";
      case "large":
        return "w-64 h-72";
      case "large-wide":
        return "w-80 h-56";
      default:
        return "w-48 h-56";
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden opacity-40">
      {projects.map((project, index) => (
        <motion.div
          key={index}
          className={`absolute ${getSizeClasses(project.size)} rounded-2xl shadow-xl`}
          style={{
            left: project.x,
            top: project.y,
            rotate: project.rotation,
            background: project.type === "gradient" ? project.gradient : project.bgColor,
            zIndex: Math.floor(Math.random() * 10)
          }}
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            y: 0,
            rotate: [project.rotation, project.rotation + 2, project.rotation - 2, project.rotation],
          }}
          transition={{
            duration: 0.8,
            delay: index * 0.05,
            rotate: {
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          {project.type === "text" && (
            <div className={`p-6 h-full flex flex-col justify-between ${project.textColor === "white" ? "text-white" : "text-black"}`}>
              <div>
                <h3 className="font-bold text-lg mb-2 leading-tight">
                  {project.title}
                </h3>
                {project.description && (
                  <p className="text-sm opacity-80 leading-snug">
                    {project.description}
                  </p>
                )}
              </div>
            </div>
          )}
          
          {project.type === "image" && (
            <ImageWithFallback
              src={project.image}
              alt="Project"
              className="w-full h-full object-cover rounded-2xl"
            />
          )}

          {project.type === "gradient" && (
            <div className="w-full h-full" />
          )}
        </motion.div>
      ))}
    </div>
  );
}
