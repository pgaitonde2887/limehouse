import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SiteSideActions = () => {
  const actions = [
    { label: "VISIT", to: "/admissions", color: "bg-forest-light" },
    { label: "PROSPECTUS", to: "/admissions", color: "bg-primary" },
    { label: "ENQUIRE", to: "/admissions", color: "bg-secondary" },
  ];

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col">
      {actions.map((action, index) => (
        <motion.div
          key={action.label}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 + index * 0.15, duration: 0.5 }}
        >
          <Link
            to={action.to}
            className={`${action.label === "VISIT" ? "" : action.color} ${action.label === "ENQUIRE" ? "text-secondary-foreground" : "text-primary-foreground"} block py-6 px-3 text-xs font-body font-semibold tracking-widest hover:pr-6 transition-all duration-300 rounded-l-lg`}
            style={{
              writingMode: "vertical-rl",
              textOrientation: "mixed",
              backgroundColor: action.label === "VISIT" ? "#d2ad4f" : undefined,
            }}
          >
            {action.label}
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default SiteSideActions;
