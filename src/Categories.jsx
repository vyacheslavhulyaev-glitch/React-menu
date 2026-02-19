const Categories = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="btn-container">
      {categories.map((category) => {
        const isActive = category === selectedCategory;

        return (
          <button
            key={category}
            type="button"
            className={`btn ${isActive ? "btn-active" : ""}`}
            onClick={() => onSelectCategory(category)}
          >
            {category === "all"
              ? "All"
              : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        );
      })}
    </div>
  );
};

export default Categories;
