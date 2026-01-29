function ProjectCard({ title, description, tech }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>
      <small>{tech}</small>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "1.5rem",
    borderRadius: "8px",
    marginBottom: "1.5rem",
  },
};

export default ProjectCard;