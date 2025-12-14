import { motion } from "framer-motion";

const SideActions = () => {
  const actions = [
    { label: "VISIT", href: "#visit", color: "bg-forest-light" },
    { label: "PROSPECTUS", href: "#prospectus", color: "bg-primary" },
    { label: "ENQUIRE", href: "#enquire", color: "bg-secondary" },
  ];

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col">
      {actions.map((action, index) => (
        <motion.a
          key={action.label}
          href={action.href}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1 + index * 0.15, duration: 0.5 }}
          className={`${action.label === "VISIT" ? "" : action.color} ${action.label === "ENQUIRE" ? "text-secondary-foreground" : "text-primary-foreground"} py-6 px-3 text-xs font-body font-semibold tracking-widest hover:pr-6 transition-all duration-300 rounded-l-lg`}
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            backgroundColor: action.label === "VISIT" ? "#d2ad4f" : undefined,
          }}
        >
          {action.label}
        </motion.a>
      ))}
    </div>
  );
};

export default SideActions;
