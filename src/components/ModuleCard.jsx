export default function ModuleCard({
    icon,
    title,
    description,
    buttonText,
    onOpen,
  }) {
    return (
      <div className="module-card">
  
        <div className="module-icon">
          {icon}
        </div>
  
        <h2 className="module-title">
          {title}
        </h2>
  
        <p className="module-description">
          {description}
        </p>
  
        <div className="module-status">
          <span className="status-dot"></span>
          Online
        </div>
  
        <button
          className="module-button"
          onClick={onOpen}
        >
          {buttonText} →
        </button>
  
      </div>
    );
  }