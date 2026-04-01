const PortfolioRenderer = ({ config, data }) => {
  if (!config?.sections) {
    return <p>No sections configured</p>;
  }

  return (
    <>
      {config.sections
        .filter((section) => section.visible)
        .sort((a, b) => a.order - b.order)
        .map((section) => {
          const Component = sectionRegistry[section.type];
          if (!Component) return null;

          return <Component key={section.type} data={data} />;
        })}
    </>
  );
};

export default PortfolioRenderer;
