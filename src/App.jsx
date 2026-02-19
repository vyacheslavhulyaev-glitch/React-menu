import { useState } from "react";
import data from "./data";
import Categories from "./Categories";
import MenuList from "./MenuList";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", ...new Set(data.map((item) => item.category))];

  const filteredItems =
    selectedCategory === "all"
      ? data
      : data.filter((item) => item.category === selectedCategory);

  return (
    <main>
      <div className="menu">
        <h2 className="title">Our Menu</h2>
        <div className="title-underline" />

        <Categories
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <MenuList items={filteredItems} />
      </div>
    </main>
  );
};

export default App;
