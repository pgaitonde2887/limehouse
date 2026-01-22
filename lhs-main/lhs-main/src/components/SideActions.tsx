import { motion } from "framer-motion";

const SideActions = () => {
  const actions = [
    { label: "PROSPECTUS", href: "https://www.limehouseschool.co.uk/uploads/lime-house-school-prospectus.pdf", color: "bg-primary", external: true },
    { label: "ENQUIRE", href: "https://app.zilter.io/forms/31a43d9cb6c44a9c88479cbff6dfd52d/a29accc7-fa9a-427f-90fa-c0cdba140bb6", color: "bg-secondary", external: true },
  ];

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col">
      {actions.map((action, index) => (
        <motion.a
          key={action.label}
          href={action.href}
          target={action.external ? "_blank" : undefined}
          rel={action.external ? "noopener noreferrer" : undefined}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1 + index * 0.15, duration: 0.5 }}
          className={`${action.color} ${action.label === "ENQUIRE" ? "text-secondary-foreground" : "text-primary-foreground"} py-6 px-3 text-xs font-body font-semibold tracking-widest hover:pr-6 transition-all duration-300 rounded-l-lg`}
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
          }}
        >
          {action.label}
        </motion.a>
      ))}
    </div>
  );
};

export default SideActions;
